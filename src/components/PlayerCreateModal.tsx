import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Integrante } from '../types/player.types';

const PlayerCreateModal: React.FC<{ player: Integrante }> = ({ player }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Crear Nuevo Jugador</Text>
            <Text style={styles.label}>Nombre Completo:</Text>
            <Text style={styles.value}>{player.NombreCompleto}</Text>
            <Text style={styles.label}>Activo:</Text>
            <Text style={styles.value}>{player.Activo ? "Sí" : "No"}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#f0f0f0",
        margin: 10,
        borderRadius: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    label: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },
    value: {
        fontSize: 16,
        marginBottom: 10,
    },
});

export default PlayerCreateModal;