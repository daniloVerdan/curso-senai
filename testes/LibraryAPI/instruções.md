// criando o container mysql

docker run -d --name sa-sql-library -e MYSQL_ROOT_PASSWORD=123 -e MYSQL_DATABASE=library-db -p 3307:3306 mysql:8

docker exec -it sa-sql-library -u root -p

docker exec -it sa-sql-library bash

mysql -u root -p

use library-db

npm init -y
npm install fastify uuid dotenv mysql2  

npm install fastify @fastify/cors  
npm install @fastify/cors                                                      

npm install dotenv    

CREATE TABLE livros (
	id INT PRIMARY KEY,
	titulo VARCHAR(100) NOT NULL,
	autor VARCHAR(100) NOT NULL,
	ano_publicacao INT NOT NULL,
	genero VARCHAR(100),
	disponivel BOOLEAN DEFAULT TRUE

)


INSERT INTO livros (
    id,
    titulo,
    autor,
    ano_publicacao,
    genero,
    disponivel
) VALUES
(1, 'Dom Casmurro', 'Machado de Assis', 1899, 'Romance', TRUE),
(2, 'O Cortiço', 'Aluísio Azevedo', 1890, 'Naturalismo', TRUE),
(3, '1984', 'George Orwell', 1949, 'Ficção distópica', FALSE),
(4, 'O Hobbit', 'J.R.R. Tolkien', 1937, 'Fantasia', TRUE),
(5, 'A Revolução dos Bichos', 'George Orwell', 1945, 'Sátira', TRUE),
(6, 'Capitães da Areia', 'Jorge Amado', 1937, 'Romance', FALSE),
(7, 'Harry Potter e a Pedra Filosofal', 'J.K. Rowling', 1997, 'Fantasia', TRUE),
(8, 'O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 1943, 'Fábula', TRUE),
(9, 'A Metamorfose', 'Franz Kafka', 1915, 'Ficção', FALSE),
(10, 'Memórias Póstumas de Brás Cubas', 'Machado de Assis', 1881, 'Romance', TRUE);


// teste
npm install -D vitest supertest