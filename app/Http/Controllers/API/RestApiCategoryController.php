<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Categorie;
use Illuminate\Http\Request;
use App\Http\Requests\CategorieRequest;
use App\Models\Product;

class RestApiCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    protected $perPage = 20;
    public function index()
    {

        $categories = Categorie::select('category_id','name')->paginate($this->perPage);
        if($categories->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak kategorii w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($categories); }
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CategorieRequest $request)
    {
        $data = $request->validated();
        $categories = new Categorie(); 
        $categories->name = $data['name'];
        $categories->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Kategoria została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Categorie $categories)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id,CategorieRequest $request)
    {
        $data = $request->validated();
       $categorie = Categorie::find($id);
       if($categorie != null)
       {
              $categorie->name = $data['name'];
              $categorie->save();
              return $responseContent = json_encode(['success' => true,'message' => 'Kategoria została zaktualizowana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Kategoria nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }


    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $categorie = Categorie::find($id);
        if($categorie != null)
        {
            $products = Product::where('category_id',$id)->get();
            if(!$products->isEmpty())
            {
                return $responseContent = json_encode(['success' => false,'message' => 'Nie można usunąć kategorii, ponieważ istnieją produkty w tej kategorii!'], JSON_UNESCAPED_UNICODE,404);
            }
            $categorie->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Kategoria została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Kategoria nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }
}
