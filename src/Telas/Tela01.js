import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela01() {
    const nav = useNavigation();

    const imagem = require('../img/Doação1.jpg');

    function proximaTela() {
        nav.navigate("Tela02");
    }

    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                <Text style={estilos.titulo}>O que é Doação de Sangue?</Text>
                <Image source={imagem} style={estilos.imagem} />

                <Text style={estilos.texto}>
                    A doação de sangue é um ato voluntário, anônimo e gratuito pelo qual uma
                    pessoa saudável cede uma parte do seu sangue para ser usado em transfusões
                    ou na fabricação de medicamentos hemoderivados.
                </Text>

                <Text style={estilos.subtitulo}>Por que é tão importante?</Text>
                <Text style={estilos.texto}>
                    • Uma única doação pode salvar até 4 vidas.{'\n'}
                    • O sangue não pode ser fabricado artificialmente.{'\n'}
                    • Apenas 1,8% da população brasileira doa sangue regularmente.{'\n'}
                    • O índice recomendado pela OMS é de 3% a 5% da população.
                </Text>

                <Text style={estilos.subtitulo}>Situação no Brasil</Text>
                <Text style={estilos.texto}>
                    O Brasil depende exclusivamente de doadores voluntários para abastecer
                    seus bancos de sangue. Em datas comemorativas e feriados prolongados,
                    os estoques caem drasticamente, colocando em risco pacientes que dependem
                    de transfusões para sobreviver, como vítimas de acidentes, pacientes
                    com câncer e portadores de doenças como anemia falciforme.
                </Text>

                <Text style={estilos.destaque}>
                    Qualquer pessoa saudável entre 16 e 69 anos pode ser doadora!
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

export default Tela01;
