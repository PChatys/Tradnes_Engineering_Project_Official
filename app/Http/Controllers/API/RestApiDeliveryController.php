<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\OrderIDRequest;
use App\Http\Requests\OrderRequest;
use App\Models\Delivery;
use App\Models\List_Order_Items;
use Illuminate\Http\Request;
use App\Models\Order_Seller;
use App\Models\Package;
use App\Models\Product;

class RestApiDeliveryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    // public function store(Request $request)
    // {
    //     $order_seller = Order_Seller::where('order_id', $request->order_id)->get();

    //      // Create delivery label
    //      foreach ($order_seller as $seller) {
    //         $deliver = Delivery::create([
    //             'order_id' => $order_id,
    //             'user_id' => $order->user_id,
    //             'seller_id' => $seller->seller_id,
    //             'company_delivery' => $seller->company_delivery,
    //         ]);
    //     }
    // }


    public function calculatePackageSize(OrderIDRequest $request)
{
    // Pobierz wszystkie zamówione produkty z bazy danych na podstawie ID zamówienia
    $list_ordered_products = List_Order_Items::where('order_id', $request->order_id)->get();

    // Tablica przechowująca ID produktów
    $search_product = [];
    
    foreach ($list_ordered_products as $product) {
        $search_product[] = $product->product_id;
    }

    // Pobierz dane produktów z bazy na podstawie ID produktów z zamówienia
    $products = Product::whereIn('product_id', $search_product)->get()->groupBy('seller_id');

    // Tablica do przechowywania paczek
    $packages = [];

    // Przechodzimy po produktach dla każdego sprzedawcy
    foreach ($products as $sellerId => $productGroup) {
        echo "Sprzedawca ID: " . $sellerId . "\n";

        // Obliczamy łączną objętość i wagę wszystkich produktów tego sprzedawcy
        $totalVolume = 0;
        $totalWeight = 0;
        $productDimensions = [];
        foreach ($productGroup as $product) {
            // Obliczamy objętość produktu (mnożymy długość, szerokość, wysokość przez ilość)
            $totalVolume += ($product->width * $product->height * $product->length) * $product->quantity;
            $totalWeight += $product->weight * $product->quantity;
            $productDimensions[] = [
                'length' => $product->length,
                'width' => $product->width,
                'height' => $product->height,
                'weight' => $product->weight,
            ];
        }

        // Szukamy paczki, której objętość i waga są większe lub równe łącznej objętości i wadze produktów tego sprzedawcy
        $search_package = Package::where('volume', '>=', $totalVolume)
                                 ->where('weight', '>=', $totalWeight)  // Uwzględniamy maksymalną wagę paczki
                                 ->whereIn('company', ['dpd', 'dhl', 'fedex'])  // Wybieramy paczki tylko od DPD, DHL i FedEx
                                 ->orderBy('volume', 'asc')
                                 ->first();

                                 DD($search_package , $totalVolume , $totalWeight);
        if ($search_package) {
            // Jeśli paczka pomieści wszystkie produkty, dodajemy ją do tablicy paczek
            $packageDimensions = [
                'length' => $search_package->length,
                'width' => $search_package->width,
                'height' => $search_package->height,
                'weight' => $search_package->max_weight, // Maksymalna waga paczki
            ];

            // Tworzymy wszystkie możliwe permutacje wymiarów paczki i produktów
            $packagePermutations = $this->getPermutations($packageDimensions);
            $productPermutations = [];
            foreach ($productDimensions as $dim) {
                $productPermutations[] = $this->getPermutations($dim);
            }

            // Próbujemy dopasować paczkę do wszystkich produktów
            $packageFits = $this->checkFit($packagePermutations, $productPermutations);

            if ($packageFits) {
                // Jeśli paczka pasuje, dodajemy ją do paczek
                $packages[] = $search_package;
                echo "Dopasowana paczka dla wszystkich produktów sprzedawcy ID: " . $sellerId . "\n";
                echo "Firma kurierska: " . $search_package->carrier . "\n";
                echo "Długość paczki: " . $search_package->length . " cm\n";
                echo "Szerokość paczki: " . $search_package->width . " cm\n";
                echo "Wysokość paczki: " . $search_package->height . " cm\n";
                echo "Objętość paczki: " . $search_package->volume . " cm³\n";
                echo "Maksymalna waga paczki: " . $search_package->max_weight . " kg\n";
            } else {
                // Jeśli paczka nie pomieści wszystkich produktów, dzielimy produkty na paczki
                echo "Produkty sprzedawcy ID: " . $sellerId . " nie zmieszczą się w jednej paczce, dzielimy je na paczki.\n";

                // Dzielimy produkty na paczki
                $remainingProducts = $productGroup;
                while (count($remainingProducts) > 0) {
                    $currentPackageVolume = 0;
                    $currentPackageWeight = 0;
                    $currentPackage = [];
                    $currentPackagePermutations = $packagePermutations; // Dla każdego produktu sprawdzamy permutacje

                    foreach ($remainingProducts as $index => $product) {
                        // Obliczanie objętości i wagi produktu
                        $productVolume = ($product->width * $product->height * $product->length) * $product->quantity;
                        $productWeight = $product->weight * $product->quantity;

                        // Sprawdzamy, czy produkt zmieści się w aktualnej paczce
                        $productDims = [
                            'length' => $product->length,
                            'width' => $product->width,
                            'height' => $product->height,
                            'weight' => $product->weight,
                        ];
                        $productPermutations = $this->getPermutations($productDims);

                        // Jeśli produkt pasuje do paczki, dodajemy go do paczki
                        if ($this->checkFit($currentPackagePermutations, [$productPermutations]) &&
                            $currentPackageWeight + $productWeight <= $search_package->max_weight) {
                            $currentPackage[] = $product;
                            $currentPackageVolume += $productVolume;
                            $currentPackageWeight += $productWeight;
                            unset($remainingProducts[$index]);
                        }
                    }

                    // Tworzymy paczkę z aktualnie dobranych produktów
                    echo "Stworzono paczkę z produktami:\n";
                    foreach ($currentPackage as $product) {
                        echo "Produkt ID: " . $product->product_id . "\n";
                    }

                    // Dodajemy paczkę do tablicy paczek
                    $packages[] = $search_package;
                }
            }
        } else {
            // Jeśli paczka nie pasuje, wypisujemy komunikat
            echo "Brak odpowiedniej paczki dla produktów sprzedawcy ID: " . $sellerId . "\n";
        }
    }

    // Na koniec, wyświetlamy informacje o paczkach
    echo "Podsumowanie paczek:\n";
    foreach ($packages as $package) {
        echo "Firma kurierska: " . $package->carrier . "\n";
        echo "Długość paczki: " . $package->length . " cm\n";
        echo "Szerokość paczki: " . $package->width . " cm\n";
        echo "Wysokość paczki: " . $package->height . " cm\n";
        echo "Objętość paczki: " . $package->volume . " cm³\n";
        echo "Maksymalna waga paczki: " . $package->max_weight . " kg\n";
    }
}

// Funkcja do generowania permutacji wymiarów (długość, szerokość, wysokość)
private function getPermutations($dimensions)
{
    $permutations = [];
    $dimensionsKeys = array_keys($dimensions);
    
    // Generowanie wszystkich permutacji (6 możliwości dla 3 wymiarów)
    foreach ($dimensionsKeys as $k1 => $v1) {
        foreach ($dimensionsKeys as $k2 => $v2) {
            foreach ($dimensionsKeys as $k3 => $v3) {
                if ($k1 !== $k2 && $k2 !== $k3 && $k1 !== $k3) {
                    $permutations[] = [
                        'length' => $dimensions[$v1],
                        'width' => $dimensions[$v2],
                        'height' => $dimensions[$v3],
                    ];
                }
            }
        }
    }
    
    return $permutations;
}

// Funkcja do sprawdzania, czy paczka pasuje do produktów w różnych permutacjach
private function checkFit($packagePermutations, $productPermutations)
{
    foreach ($packagePermutations as $packagePerm) {
        foreach ($productPermutations as $productPerm) {
            if (
                $packagePerm['length'] >= $productPerm['length'] &&
                $packagePerm['width'] >= $productPerm['width'] &&
                $packagePerm['height'] >= $productPerm['height']
            ) {
                return true; // Jeśli pasuje, zwracamy true
            }
        }
    }
    
    return false; // Jeśli żadna permutacja nie pasuje
}





    /**
     * Display the specified resource.
     */
    public function show(Delivery $delivery)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Delivery $delivery)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Delivery $delivery)
    {
        //
    }
}
