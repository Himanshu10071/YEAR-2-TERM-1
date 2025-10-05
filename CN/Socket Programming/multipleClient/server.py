import socket
import threading

def handle_client(conn, addr):
    print(f"Got connection from {addr}")
    while True:
        data = conn.recv(1024)

        if (data.decode() == 'exit') or (not data):
            break
        print(f"Received Data: {data.decode()}")
    conn.close()
    print(f"Connection from {addr} closed")

server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server_socket.bind(('127.0.0.1', 12345))
server_socket.listen()

print("Server listening on 127.0.0.1:12345")

while True:
    conn, addr = server_socket.accept()
    thread = threading.Thread(target=handle_client, args=(conn, addr))
    thread.start()
