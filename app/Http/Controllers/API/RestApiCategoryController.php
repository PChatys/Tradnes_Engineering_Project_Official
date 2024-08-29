<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Categories;
use Illuminate\Http\Request;
use App\Http\Requests\CategorieRequest;

class RestApiCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $categories = Categories::select('id','name')->get();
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
        $categories = new Categories(); 
        $categories->name = $data['name'];
        $categories->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Kategoria została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Categories $categories)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id,CategorieRequest $request)
    {
        $data = $request->validated();
       $categorie = Categories::find($id);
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
        $categorie = Categories::find($id);
        if($categorie != null)
        {
            $categorie->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Kategoria została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Kategoria nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }
}
