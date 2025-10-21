import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:get/get_core/src/get_main.dart';
import 'package:get/get_navigation/get_navigation.dart';

import '../controller/socketConnect.dart';
import '../view/chat.dart';

class InputTextCard extends StatefulWidget {
  const InputTextCard({super.key});

  @override
  State<InputTextCard> createState() => _InputTextCardState();
}

class _InputTextCardState extends State<InputTextCard> {
  SocketIoConnectionController socketIoConnectionController = Get.put(SocketIoConnectionController());

  final formKey =GlobalKey<FormState>();
  sta(){
    Get.defaultDialog(
      content:
      Column(
        children: [
          Form(child: TextFormField(
            key: formKey,
            decoration: InputDecoration(
              border: OutlineInputBorder(),
            ),
            validator: (val){
              if(val == null || val.isEmpty){
                return 'Please Inter group';
              }
              return null;
            },
            controller: socketIoConnectionController.groupController,
          )
          )
        ],
      ),
      title: 'Enter group name',
      actions: [
        TextButton(onPressed: (){}, child: Icon(Icons.cancel)),
        TextButton(onPressed: (){
          socketIoConnectionController.joinRoom(socketIoConnectionController.groupController.text);
          // if(formKey.currentState!.validate()) {
          Get.back();
          Get.to(()=>ChatPge(), fullscreenDialog: true);
          // }
        }, child: Icon(Icons.done_all))
      ]
    );
  }


  @override
  Widget build(BuildContext context) {
    return Container(
      child: TextButton(
          onPressed: sta,
          child: Text('start Chatting')
      ),
    );
  }
}

