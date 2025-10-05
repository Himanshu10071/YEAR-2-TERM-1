import socket
import threading

socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
socket.connect(('127.0.0.1', 12345))

def handle_receive():   
    while True:
        message = socket.recv(1024)
        if message.decode() == 'exit':
            socket.close()
            break
        print(f"Message from server: {message.decode()}")


def handle_send():
    while True:
        message = input()
        socket.send(message.encode())
        if message == 'exit':
            socket.close()
            break    


sendingThread  = threading.Thread(target=handle_send)
receiveingThread = threading.Thread(target=handle_receive)
sendingThread.start()
receiveingThread.start()