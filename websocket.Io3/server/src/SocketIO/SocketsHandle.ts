import  {createChat}  from "../controller/chatController.ts";
import { chatModdleWare } from "../middleware/chatmiddleWare.ts";


export const registerChatHandlers=(io:any, socket:any)=> {
  console.log("User connected:", socket.id);
  socket.emit("me", socket.id);

  socket.on("join_room", (room: any) => {
    socket.join(room.group.toString());
  });

  socket.on("send_message", async (data: any) => {
    try {
      const validated = await chatModdleWare(data);

     
      if (validated.error) {
        // Log validation issues if present and inform the sender
        validated.issues?.forEach(issue => {
          const errorIssues =issue.message;
           socket.emit("error_message", {error:errorIssues});
          console.log(`Field: ${issue.path}, Message_error: ${errorIssues}`);
          
        });
      }
      else{
         // Save to DB
      const message = await createChat(validated.data);

      io.to(data.group).emit("receive_message", message);
      }

    } catch (err) {
      console.error("Socket error:", err);
      socket.emit("error_message", { message: "Invalid message data." });
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
}


