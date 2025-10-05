import socket


socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
print('Socket created')

# socket = socket.socket(socket.AF_INET, socket.UD)


socket.bind(('127.0.0.1', 12345))

socket.listen()


conn, addr = socket.accept() # this socket.accept() will also give you a socket object and address from which the data is coming
print(f"Got connection from {addr}")

while True:
    data = conn.recv(1024)
    
    if data.decode() == 'exit':
        socket.close()
        conn.close()
        break
    print(f"Received data: {data.decode()}")


    response = input("Enter response: ")
    conn.send(response.encode())





