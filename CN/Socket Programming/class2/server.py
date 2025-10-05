import socket

sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

sock.bind(('127.0.0.1', 12345))

sock.listen()

connection, address = sock.accept()


while True:
    messageFromClient = connection.recv(1024)
    if messageFromClient.decode() == 'exit':
        sock.close()
        connection.close()
        break
    # the message from the client is received and printed
    print(f"Message from Client: {messageFromClient.decode()}")

    messageToClient = input()
    connection.send(messageToClient.encode())


