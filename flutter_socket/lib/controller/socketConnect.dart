

import 'package:get/get.dart';
import 'package:socket_io_client/socket_io_client.dart' as IO;
import 'package:flutter/material.dart';

class SocketIoConnectionController extends GetxController{
  // IO.Socket socket = IO.io('http://localhost:3000', <String, dynamic>{
  //   'transports': ['websocket'],
  //   'autoConnect': false,
  // });
  // socket.connect();

  var currentTime = DateTime.now().obs;

  var messageList = [].obs;
  var socketId = ''.obs;

  TextEditingController messageController = TextEditingController();
  TextEditingController groupController = TextEditingController();

  IO.Socket? socket;
  @override
  void onInit() {
    // TODO: implement onInit
    super.onInit();
    myConnection();
    getMessage();
  }

  void myConnection(){
    socket  = IO.io('http://172.16.93.138:5000', <String, dynamic>{
      'transports': ['websocket'],
      'autoConnect': false,
    });
    socket?.connect();
    socket?.onConnect((_){
      print('ok fine connected');
      socket!.on('me', (data){
        socketId.value=data;
        print('users : $data');
      });
    });

  }

  void joinRoom(var group){
    socket!.emit('join_group',{"group":group});
  }


  
  void getMessage(){
    socket!.on('receive_message', (data){
      print(data);
      messageList.add(data);
      print(data);
    });
  }
  

  void sendMessage(){
    print('currentTime${currentTime.value}');
    final payLoad ={
      'socketId': socketId.value,
      'message': messageController.text,
      'group': groupController.text,
      'time': currentTime.value.toIso8601String(),
    };
    socket!.emit('send_message',payLoad);
  }


}
