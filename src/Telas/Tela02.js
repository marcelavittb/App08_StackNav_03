import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela02() {
    const nav = useNavigation();

    const imagem = require('../img/Doação2.jpg');

    function proximaTela() {
        nav.navigate("Tela03");
    }

    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                <Text style={estilos.titulo}>Quem Pode Doar?</Text>
                <Image source={imagem} style={estilos.imagem} />

                <Text style={estilos.texto}>
                    Para doar sangue no Brasil, é necessário atender aos requisitos
                    estabelecidos pela Resolução da Diretoria Colegiada (RDC) nº 34/2014
                    da ANVISA.
                </Text>

                <Text style={estilos.subtitulo}>Requisitos Básicos</Text>
                <Text style={estilos.texto}>
                    • Ter entre 16 e 69 anos (menores de 18 precisam de autorização dos pais).{'\n'}
                    • Pesar no mínimo 50 kg.{'\n'}
                    • Estar em boas condições de saúde.{'\n'}
                    • Não estar em jejum (evitar alimentos gordurosos antes da doação).{'\n'}
                    • Ter dormido pelo menos 6 horas na noite anterior.
                </Text>

                <Text style={estilos.subtitulo}>Intervalos entre Doações</Text>
                <Text style={estilos.texto}>
                    • Homens: podem doar até 4 vezes por ano.{'\n'}
                    • Mulheres: podem doar até 3 vezes por ano.{'\n'}
                    • O intervalo mínimo entre doações é de 2 meses para homens e
                    3 meses para mulheres.
                </Text>

                <Text style={estilos.subtitulo}>Situações que Impedem a Doação</Text>
                <Text style={estilos.texto}>
                    • Gripe, resfriado ou febre recente (aguardar 7 dias).{'\n'}
                    • Gravidez ou amamentação.{'\n'}
                    • Uso de certos medicamentos.{'\n'}
                    • Tatuagem ou piercing recente (aguardar 12 meses).{'\n'}
                    • Consumo de álcool nas últimas 12 horas.
                </Text>

                <Text style={estilos.destaque}>
                    A doação é segura! Agulhas e equipamentos são sempre esterilizados e descartáveis.
                </Text>
            </ScrollView>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={telaAnterior} />
                <Button title="PROXIMO" onPress={proximaTela} />
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#1a0000',
    },
    corpo: {
        flex: 1,
        padding: 20,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: 20,
        marginTop: 10,
    },
    subtitulo: {
        fontSize: 20,
        color: '#ff6b6b',
        marginTop: 18,
        marginBottom: 8,
        fontWeight: 'bold',
    },
    texto: {
        fontSize: 16,
        color: 'white',
        lineHeight: 26,
        textAlign: 'justify',
    },
    destaque: {
        fontSize: 18,
        color: '#ff6b6b',
        textAlign: 'center',
        marginVertical: 20,
        fontWeight: 'bold',
    },
    botoes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 20,
        backgroundColor: '#1a0000',
    },
    imagem: {
        width: 150,
        height: 180,
        resizeMode: 'cover',
        borderRadius: 8,
        marginBottom: 12,
        alignSelf: 'center',
    },
});

export default Tela02;
