<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Categorie;
use Illuminate\Http\Request;
use App\Http\Requests\CategorieRequest;
use App\Http\Requests\GroupCategoryRequest;
use App\Http\Requests\MainCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Requests\UpdateGroupCategoryRequest;
use App\Http\Requests\UpdateMainCategoryRequest;
use App\Models\Main_Category;
use App\Models\Product;
use App\Models\Group_Category;

class RestApiCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function index()
    {


        $categories = Main_Category::with([
            'group_category' => function($query){
                $query->select('main_category_id','group_category_id','name');
            },
            'group_category.category' => function($query){
                $query->select('category_id','group_category_id','name');
            },
            ])->select('main_category_id','name')->get();
        if($categories->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak kategorii w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($categories); }
        
    }

    /**
     * Store a newly created resource in storage.
     */

    public function store_main_category(MainCategoryRequest $request)
    {
        $data = $request->validated();
        $main_category = new Main_Category();
        $main_category->name = $data['name'];
        $main_category->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Główna kategoria została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
    }

    public function store_group_category(GroupCategoryRequest $request)
    {
        $data = $request->validated();
        $group_category = new Group_Category();
        $group_category->name = $data['name'];
        $group_category->main_category_id = $data['main_category_id'];
        $group_category->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Grupa kategorii została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
    }

    public function store(CategorieRequest $request)
    {
        $data = $request->validated();
        $categories = new Categorie(); 
        $categories->name = $data['name'];
        $categories->group_category_id = $data['group_category_id'];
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
    
    public function update_main_category(UpdateMainCategoryRequest $request)
    {
        $data = $request->validated();
        $main_category = Main_Category::find($data['main_category_id']);
        if($main_category != null)
        {
            isset($data['name']) ? $main_category->name = $data['name'] : $main_category->name;
            $main_category->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Główna kategoria została zaktualizowana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Główna kategoria nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }


    public function update_group_category(UpdateGroupCategoryRequest $request)
    {
        $data = $request->validated();
        $group_category = Group_Category::find($data['group_category_id']);
        if($group_category != null)
        {
            
            isset($data['name']) ? $group_category->name = $data['name'] : $group_category->name;
            isset($data['main_category_id']) ? $group_category->main_category_id = $data['main_category_id'] : $group_category->main_category_id;
            $group_category->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Grupa kategorii została zaktualizowana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Grupa kategorii nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }

    public function update(UpdateCategoryRequest $request)
    {
        $data = $request->validated();
       $categorie = Categorie::find($data['category_id']);
       if($categorie != null)
       {
            isset($data['name']) ? $categorie->name = $data['name'] : $categorie->name;
            isset($data['group_category_id']) ? $categorie->group_category_id = $data['group_category_id'] : $categorie->group_category_id;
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

     public function destroy_main_category($id)
    {
        $main_category = Main_Category::find($id);
        if($main_category != null)
        {
            $group_categories  = Group_Category::where('main_category_id',$id)->get();
            
            if(!$group_categories->isEmpty() )
            {
                return $responseContent = json_encode(['success' => false,'message' => 'Nie można usunąć głównej kategorii, ponieważ istnieją grupy kategorii w tej kategorii!'], JSON_UNESCAPED_UNICODE,404);
            }
            $main_category->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Główna kategoria została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Główna kategoria nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }

    public function destroy_group_category($id)
    {
        $group_category = Group_Category::find($id);
        if($group_category != null)
        {
            $categories  = Categorie::where('group_category_id',$id)->get();
            if(!$categories->isEmpty())
            {
                return $responseContent = json_encode(['success' => false,'message' => 'Nie można usunąć grupy kategorii, ponieważ istnieją kategorie w tej grupie!'], JSON_UNESCAPED_UNICODE,404);
            }
            $group_category->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Grupa kategorii została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Grupa kategorii nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }

    }

    public function destroy_category ($id)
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
