import socket

sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

sock.connect((('127.0.0.1', 12345)))

while True:
    message = input()
    sock.send(message.encode())
    if message == 'exit':
        sock.close()
        break

    messageFromServer = sock.recv(1024)
    print(f"Message from server: {messageFromServer.decode()}")