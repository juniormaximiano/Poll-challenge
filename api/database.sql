

CREATE DATABASE IF NOT EXISTS votacao_sys_signo;
USE votacao_sys_signo;

CREATE TABLE IF NOT EXISTS enquetes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    data_inicio DATETIME NOT NULL, 
    data_final DATETIME NOT NULL, 
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS opcoes_enquete (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_enquete INT NOT NULL,       
    texto_opcao VARCHAR(255) NOT NULL,
    votos INT DEFAULT 0,
    FOREIGN KEY (id_enquete) REFERENCES enquetes(id) ON DELETE CASCADE
);



INSERT INTO enquetes (titulo, data_inicio, data_final) 
VALUES ('Qual a melhor tecnologia para Backend?', NOW() - INTERVAL 1 DAY, NOW() + INTERVAL 1 DAY);

SET @id_enquete = LAST_INSERT_ID();

INSERT INTO opcoes_enquete (id_enquete, texto_opcao, votos) VALUES 
(@id_enquete, 'Node.js', 5),
(@id_enquete, 'Java / Spring', 3),
(@id_enquete, 'C# / .NET', 2),
(@id_enquete, 'Python', 4);