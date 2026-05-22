import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Principal() {
    const nav = useNavigation();

    const imagem = require('../img/Doação.jpg');

    function proximaTela() {
        nav.navigate("Tela01");
    }

    return (
        <View style={estilos.fundo}>
            <Text style={estilos.subtitulo}>Stack Navigation - parte 2</Text>
            <Text style={estilos.titulo}>DOAÇÃO DE SANGUE</Text>
            <Image source={imagem} style={estilos.imagem} />
            <Text style={estilos.descricao}>
                Você sabe a importância de doar sangue no Brasil?
            </Text>
            <Button
                title="SAIBA MAIS"
                onPress={proximaTela}
            />
            <Text style={estilos.rodape}>DSV MOBILE</Text>
        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    subtitulo: {
        fontSize: 18,
        color: '#555',
        marginBottom: 10,
    },
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#c0392b',
        textAlign: 'center',
        marginBottom: 20,
    },
    descricao: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        marginBottom: 30,
    },
    rodape: {
        fontSize: 20,
        color: '#c0392b',
        fontWeight: 'bold',
        marginTop: 30,
    },
    imagem: {
        width: 150,
        height: 160,
        resizeMode: 'cover',
        borderRadius: 100,
        marginBottom: 20,
    },
});

export default Principal;
