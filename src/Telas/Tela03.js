import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela03() {
    const nav = useNavigation();
    const imagem = require('../img/Doação3.jpg');
    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                
                <Text style={estilos.titulo}>Onde e Como Doar?</Text>
                <Image source={imagem} style={estilos.imagem} />
                
                <Text style={estilos.texto}>
                    Qualquer hemocentro, banco de sangue ou unidade coletora credenciada
                    pode receber sua doação. No Brasil, existem mais de 60 hemocentros
                    distribuídos por todos os estados.
                </Text>

                <Text style={estilos.subtitulo}>Como Funciona o Processo?</Text>
                <Text style={estilos.texto}>
                    • Cadastro e triagem clínica (entrevista confidencial).{'\n'}
                    • Teste de hemoglobina (picada no dedo).{'\n'}
                    • Coleta do sangue (dura cerca de 10 minutos).{'\n'}
                    • Lanche e descanso de 15 minutos após a doação.{'\n'}
                    • O processo todo dura aproximadamente 1 hora.
                </Text>

                <Text style={estilos.subtitulo}>Principais Hemocentros no Brasil</Text>
                <Text style={estilos.texto}>
                    • HEMOSP (São Paulo){'\n'}
                    • HEMOMINAS (Minas Gerais){'\n'}
                    • HEMORIO (Rio de Janeiro){'\n'}
                    • HEMOCE (Ceará){'\n'}
                    • HEMOBA (Bahia){'\n'}
                    • HEMOMAT (Mato Grosso){'\n'}
                    • HEMOSUL (Mato Grosso do Sul)
                </Text>

                <Text style={estilos.subtitulo}>Como Divulgar a Causa?</Text>
                <Text style={estilos.texto}>
                    Além de doar, você pode ajudar compartilhando informações nas redes
                    sociais, incentivando amigos e familiares, e participando de campanhas
                    como o Junho Vermelho — mês nacional de doação de sangue, criado para
                    alertar sobre a queda dos estoques nos bancos de sangue durante o
                    período de férias escolares.
                </Text>

                <Text style={estilos.destaque}>
                    Doe sangue. Doe vida. Seja um herói anônimo! 🩸❤️
                </Text>
            </ScrollView>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={telaAnterior} />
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
        width: 280,
        height: 160,
        resizeMode: 'cover',
        borderRadius: 8,
        marginBottom: 12,
        alignSelf: 'center',
    },
});

export default Tela03;
