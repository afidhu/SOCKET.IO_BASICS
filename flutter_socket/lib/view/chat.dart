import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:get/get_core/src/get_main.dart';
import 'package:intl/intl.dart';

import '../controller/socketConnect.dart';

class ChatPge extends StatefulWidget {
  const ChatPge({super.key});

  @override
  State<ChatPge> createState() => _ChatPgeState();
}

class _ChatPgeState extends State<ChatPge> {
  SocketIoConnectionController socketIoConnectionController = Get.put(
    SocketIoConnectionController(),
  );
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.teal,
      appBar: AppBar(
        title: Text('Chat Now!!'),
        centerTitle: true,
        backgroundColor: Colors.tealAccent,
      ),
      body: Stack(
        children: [
          SizedBox(
            height: 200,
            child: Obx(
              () => ListView.builder(
                itemCount: socketIoConnectionController.messageList.length,
                itemBuilder: (context, index) {
                  var data = socketIoConnectionController.messageList[index];
                  if (data['socketId'] !=
                      socketIoConnectionController.socketId.value) {
                    return Positioned(
                      left: 10,
                      top: 10,
                      child: Align(
                        alignment: Alignment.topLeft,
                        child: Card(child: Text(data['message'])),
                      ),
                    );
                  } else {
                    return Positioned(
                      right: 10,
                      top: Get.height * 0.1,
                      child: Align(
                        alignment: Alignment.topRight,
                        child: Card(child: Column(
                          children: [
                            Text(data['message']),
                            Text(DateFormat('h:mm a').format(
                                DateTime.parse(data['time'].toString())))
                          ],
                        )),
                      ),
                    );
                  }
                },
              ),
            ),
          ),

          Align(
            alignment: Alignment.bottomCenter,
            child: Positioned(
              child: Container(
                margin: EdgeInsets.symmetric(
                  horizontal: 10,
                  vertical: Get.height * .03,
                ),
                child: TextField(
                  controller: socketIoConnectionController.messageController,
                  decoration: InputDecoration(
                    fillColor: Colors.white,
                    filled: true,
                    hintText: 'Enter message',
                    suffix: IconButton(
                      onPressed: socketIoConnectionController.sendMessage,
                      icon: Icon(Icons.send, color: Colors.green),
                    ),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(20),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
