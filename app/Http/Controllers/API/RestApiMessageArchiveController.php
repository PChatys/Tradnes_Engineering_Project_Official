<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\MessageArchiveRequest;
use App\Models\Chat;
use App\Models\Message;
use App\Models\Message_Archive;
use Illuminate\Http\Request;
use Termwind\Components\Raw;
use App\Models\User;
use App\Models\User_Archive;
use App\Models\Client;
use App\Models\Seller;
use App\Models\Company;
use App\Models\Attachment;
use App\Models\Attachment_Archive;
use Illuminate\Support\Facades\DB;


class RestApiMessageArchiveController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $messages_archive = Message_Archive::with([
            'attachment_archive' => function ($query) {
                $query->select('attachment_id','path', 'proper_name');  // Select only the necessary columns
            },
            'user_sender_archive' => function ($query) {
                $query->select('user_archive_id', 'name_surname', 'email', 'phone_number');  // Select only the necessary columns
            },
            'user_reciver_archive' => function ($query) { // Select only the necessary columns
                $query->select('user_archive_id', 'name_surname', 'email', 'phone_number'); 
            }
        ])->get();
        if($messages_archive->isEmpty())
        {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak wiadomości w archiwum!'], JSON_UNESCAPED_UNICODE, 404);
        }
        else{   return response()->json($messages_archive);   }
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(MessageArchiveRequest $request)
    {
        $data = $request->validated();
        $chat = Chat::where('chat_id', $data['chat_id'])->first();
        if($chat != null)
        {

            // Archive users
            $users_chat = Message::where('chat_id', $data['chat_id'])->first();
            $sender_id = $users_chat->sender_id;
            $this->archive_users($sender_id);
            $reciver_id = $users_chat->reciver_id;
            $this->archive_users($reciver_id);
            

            //Archives attachments



        
            $messages = Message::where('chat_id', $data['chat_id'])->get();
            $messages_id = $messages->pluck('message_id')->filter();

            foreach($messages_id as $message_id)
            {
                $message = Message::where('message_id', $message_id)->first();
                $message_archive = new Message_Archive();
                $message_archive->message_id = $message->message_id;
                $message_archive->chat_id = $message->chat_id;
                $message_archive->sender_id = $message->sender_id;
                $message_archive->reciver_id = $message->reciver_id;
                $message_archive->content = $message->content;
                //
                $attachment_id = $message->attachment_id;
                $attachment = Attachment::where('attachment_id', $attachment_id)->first();
                $check_archive_attachment = Attachment_Archive::where('attachment_id', $attachment_id)->first();
                if($check_archive_attachment == null && $attachment != null)
                {
                    $attachment_archive = new Attachment_Archive();
                    $attachment_archive->attachment_id = $attachment->attachment_id;
                    $attachment_archive->name = $attachment->name;
                    $attachment_archive->path = $attachment->path;
                    $attachment_archive-> proper_name = $attachment->proper_name;
                    $attachment_archive->archive_date = now();
                    $attachment_archive->save();
                }
                //
                $message_archive->date_time_of_send = $message->date_time_of_send;
                $message_archive->attachment_id = $message->attachment_id;
                $message_archive->archive_date = now();
                $message_archive->save();
                if($attachment != null)
                {
                    $attachment->delete();
                }
                
                $message->delete();
            }
            $chat->delete();
            return $responseContent = json_encode(['success' => false, 'message' => 'Chat został zarchiwizowany'], JSON_UNESCAPED_UNICODE, 200);


            
        }
        
       
        
    
        //
    }


    public function archive_users(int $user_id)
    {
        $user_archive_exist =User_Archive::where('user_id', $user_id)->first();
        if(!$user_archive_exist)
        {
            $user = User::where('id', $user_id)->first();
            $user_archive = new User_Archive();
            $user_archive->email = $user->email;
            $type = $user->type;
            if($type ==1)
            {
                $user_client = Client::where('user_id', $user_id)->first();
                $user_archive->user_id = $user_id;
                $user_archive->name_surname = $user_client->name . ' ' . $user_client->surname; 
                $user_archive->street = $user_client->street;
                $user_archive->house_number = $user_client->house_number;
                $user_archive->apartment_number = $user_client->apartment_number;
                $user_archive->city = $user_client->city;
                $user_archive->zip_code = $user_client->zip_code;
                $user_archive->type_account = 'client';
                $user_archive->phone_number = $user_client->phone_number;
                $user_archive->NIP = null;
            }
            else if($type == 2)
            {
                $user_seller = Seller::where('user_id', $user_id)->first();
                $user_archive->user_id = $user_id;
                $user_archive->name_surname = $user_seller->name . ' ' . $user_seller->surname;
                $user_archive->phone_number = $user_seller->phone_number;
                $user_company = Company::where('company_id', $user_seller->company_id)->first();
                $user_archive->street = $user_company->street;
                $user_archive->house_number = $user_company->house_number;
                $user_archive->apartment_number = $user_company->local_number;
                $user_archive->city = $user_company->city;
                $user_archive->zip_code = $user_company->zip_code;
                $user_archive->type_account = 'seller';
                $user_archive->NIP = $user_company->NIP;
            }
            //Employment remember add this very important information!!!!



            $user_archive->save();
        }
       // Zmiana danych przez uzytkownika musi powodowac zmiane danych w archiwum usersów !!! ???????
    }

    /**
     * Display the specified resource.
     */
    public function show(Message_Archive $messages_Archive)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Message_Archive $messages_Archive)
    {
        //No update in archive
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        DB::beginTransaction();

        try {
            $message_archive = Message_Archive::where('chat_id', $id)->get();

            if ($message_archive->isNotEmpty()) 
            {
                foreach ($message_archive as $message) 
                {
                    $attachment_id = $message->attachment_id;

                    $attachment = Attachment_Archive::where('attachment_id', $attachment_id)->first();
                    if ($attachment) { $attachment->delete(); }

                    $message->delete();
                }

                DB::commit();
                return response()->json(['success' => true, 'message' => 'Konwersacja została usunięta.'], 200, [], JSON_UNESCAPED_UNICODE);
            } 
            else 
            {
                DB::rollBack();
                return response()->json(['success' => false, 'message' => 'Konwersacja nie istnieje w archiwum.'], 404, [], JSON_UNESCAPED_UNICODE);
            }
        } catch (\Exception $e) {

            DB::rollBack();
            return response()->json(['success' => false, 'message' => 'Wystąpił błąd podczas przetwarzania żądania.'], 500, [], JSON_UNESCAPED_UNICODE);
        }
    }
}
