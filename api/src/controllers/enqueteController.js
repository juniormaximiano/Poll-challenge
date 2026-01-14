const db = require('../config/db');

const enqueteController = {

    list: async (req, res) => {
        try {
            const [rows] = await db.query('SELECT * FROM enquetes ORDER BY id desc');

            const horaAtual = new Date();

            const enquetesComStatus = rows.map(enquete => {
                let status = '';
                if (horaAtual < enquete.data_inicio) {
                    status = 'Não iniciada';
                } else if (horaAtual > enquete.data_final) {
                    status = 'Finalizada';
                } else {
                    status = 'Em andamento';
                }
                return { ...enquete, status: status };
            });

            res.json(enquetesComStatus);
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Erro ao listar enquetes' });
        }
    },

    create: async (req, res) => {
        try {
            const { titulo, dataInicio, dataFinal, opcoes } = req.body;

            if (!titulo || !dataInicio || !dataFinal) {
                return res.status(400).json({ erro: 'Faltam dados.' });
            }

            if (!opcoes || opcoes.length < 3) {
                return res.status(400).json({ erro: 'Mínimo de 3 opções !' });
            }

            const [result] = await db.query(
                'INSERT INTO enquetes (titulo, data_inicio, data_final) VALUES (?, ?, ?)',
                [titulo, dataInicio, dataFinal]
            );

            const idEnquete = result.insertId;
            const dadosOpcoes = opcoes.map(texto => [idEnquete, texto]);

            await db.query(
                'INSERT INTO opcoes_enquete (id_enquete, texto_opcao) VALUES ?',
                [dadosOpcoes]
            );

            req.io.emit('nova_enquete', { id: idEnquete, titulo });
            res.status(201).json({ mensagem: 'Enquete criada!', id: idEnquete });

        } catch (error) {
            console.log(error);
            res.status(500).json({ erro: 'Deu ruim ao criar' });
        }
    },

    getOne: async (req, res) => {
        try {
            const { id } = req.params;

            const [enqueteRows] = await db.query('SELECT * FROM enquetes where id = ?', [id]);

            if (enqueteRows.length === 0) {
                return res.status(404).json({ erro: 'Enquete não encontrada' });
            }

            const [opcoesRows] = await db.query('SELECT * FROM opcoes_enquete WHERE id_enquete = ?', [id]);

            const respostaCompleta = {
                ...enqueteRows[0],
                opcoes: opcoesRows
            };

            res.json(respostaCompleta);

        } catch (error) { 
            console.log(error);
            res.status(500).json({ erro: 'Erro ao buscar detalhes' });
        }
    },

    vote: async (req, res) => {
        try {
            const { idOpcao } = req.body;

            if (!idOpcao) return res.status(400).json({ erro: 'Falta o ID da opção' });

            await db.query('UPDATE opcoes_enquete SET votos = votos + 1 WHERE id = ?', [idOpcao]);

            req.io.emit('novo_voto', { idOpcao: Number(idOpcao) });

            res.status(200).json({ msg: 'Voto computado' });

        } catch (error) {
            console.log(error);
            res.status(500).json({ erro: 'Erro ao votar' });
        }
    }

};

module.exports = enqueteController;