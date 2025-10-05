import socket
import threading


def handle_receive():
    while True:
        data = connection.recv(1024)
        if data == 'exit':
            connection.close()
            socket.close()
            break
        print(f"Message from Client: {data.decode()}")
        


def handle_send():
    while True:
        message = input()
        connection.send(message.encode())
        if message == 'exit':
            connection.close()
            socket.close()
            break
    

socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
socket.bind(('127.0.0.1', 12345))
socket.listen()
connection, address = socket.accept()



receiveingThread = threading.Thread(target=handle_receive)
sendingThread  = threading.Thread(target=handle_send)
receiveingThread.start()
sendingThread.start()