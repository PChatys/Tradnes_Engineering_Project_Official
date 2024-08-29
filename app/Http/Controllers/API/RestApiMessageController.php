<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;
use App\Models\Chat;
use App\Http\Requests\MessageRequest;
use App\Models\Attachments;
use Illuminate\Support\Facades\DB;

class RestApiMessageController extends Controller
{

    protected $path_defult = '/Default/img/src/'; // Default path for the file attachment
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $messages = Message::all();
        if($messages->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak wiadomości w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else {return response()->json($messages); }

    }

    /**
     * Store a newly created resource in storage.
     */

     
    public function store(MessageRequest $request)
    {
        DB::beginTransaction();  
        try {
            
            $chat_exist = Message::where('sender_id', $request->input('sender_id'))->where('reciver_id', $request->input('reciver_id'))->exists();
                                
            $chat_exist2 = Message::where('sender_id', $request->input('reciver_id'))->where('reciver_id', $request->input('sender_id'))->exists();
    
            $chat_id = null;
    
            // If no previous chat exists, create a new chat
            if (!$chat_exist && !$chat_exist2) 
            {
                $chat = new Chat();
                $chat->save();
                $chat_id = $chat->id;
            } 
            // If chat exists, fetch its ID
            else 
            {
                if ($chat_exist) {
                    $chat = Message::where('sender_id', $request->input('sender_id'))->where('reciver_id', $request->input('reciver_id'))->first();
                    $chat_id = $chat->chat_id;
                } else {
                    $chat = Message::where('sender_id', $request->input('reciver_id'))->where('reciver_id', $request->input('sender_id'))->first();
                    $chat_id = $chat->chat_id;
                }
            }
    
            
            $request->merge(['chat_id' => $chat_id]);
    
           
            $data = $request->validate([
                'chat_id' => 'required|integer|exists:chat,id',
                'sender_id' => 'required|integer|exists:users,id',
                'reciver_id' => 'required|integer|exists:users,id',
                'content' => 'required|string|max:255',
                'attachment_id' => 'nullable|integer|exists:attachments,id',
            ]);
    
            
            if ($request->input('name') != null) 
            {
                $generateProperName = $this->generateProperName();
                $path = $this->path_defult . $generateProperName;
    
                $attachment = new Attachments();
                $attachment->name = $request->input('name');
                $attachment->proper_name = $generateProperName;
                $attachment->path = $path;
                $attachment->save();
    
                $data['attachment_id'] = $attachment->id;
            }
    
            // Create and save the new message
            $message = new Message();
            $message->chat_id = $data['chat_id'];
            $message->sender_id = $data['sender_id'];
            $message->reciver_id = $data['reciver_id'];
            $message->content = $data['content'];
            $message->date_time_of_send = $data['date_time_of_send'] ?? now();
            $message->attachment_id = $data['attachment_id'] ?? null;
            $message->save();

            DB::commit();
            return $responseContent = json_encode(['success' => true, 'message' => 'Wiadomość została wysłana!'], JSON_UNESCAPED_UNICODE, 200);
        } catch (\Exception $e) {
           
            DB::rollBack();
            return $responseContent = json_encode(['success' => false, 'message' => 'Błąd podczas wysyłania wiadomości'], JSON_UNESCAPED_UNICODE, 500);
        }
    }

    private function generateProperName()
    {
        // Generate a random 7-digit number
        $randomNumber = random_int(1000000, 9999999);
        
        // Get the current date and time in 'YmdHis' format (YearMonthDayHourMinuteSecond)
        $currentDateTime = now()->format('YmdHis');
        
        // Combine the random number and the current date-time to form the proper name
        return $randomNumber . '_' . $currentDateTime;
    }

    /**
     * Display the specified resource.
     */
    public function show(Message $message)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Message $message)
    {

        // No update method
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $message = Message::find($id);
        if($message)
        {
            $message->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Wiadomość została usunięta!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Wiadomość nie istnieje!'], JSON_UNESCAPED_UNICODE,404);
        }

    }

    public function destroy_by_chat_id($chat_id)
{
    DB::beginTransaction();  
    try {
        
        $message = Message::where('chat_id', $chat_id);

        if ($message->exists()) 
        {
            
            $attachment = Message::where('chat_id', $chat_id)->get();
            $attachment_id = $attachment->pluck('attachment_id')->filter();
            Attachments::whereIn('id', $attachment_id)->delete();

           
            $message->delete();
            $chat = Chat::find($chat_id);
            if ($chat) {
                $chat->delete();
            }

           
            DB::commit();
            return $responseContent = json_encode(['success' => true, 'message' => 'Chat został usunięty!'], JSON_UNESCAPED_UNICODE, 200);
        } 
        else 
        {
            
            DB::rollBack();
            return $responseContent = json_encode(['success' => false, 'message' => 'Chat nie istnieje!'], JSON_UNESCAPED_UNICODE, 404);
        }
    } catch (\Exception $e) {
        
        DB::rollBack();
        return $responseContent = json_encode(['success' => false, 'message' => 'Błąd podczas usuwania chatu!'], JSON_UNESCAPED_UNICODE, 500);
    }
}
}
