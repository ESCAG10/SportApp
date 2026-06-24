import React from "react";
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Role {
    id: number;
    nombre: string;
}

interface Integrante {
    id: string;
    nombre: string;
    apellido: string;
    foto?: string;
    activo: boolean;
    fechaNacimiento?: string;
    createdAt?: string;
    updatedAt?: string;
    roles?: Role[];
}

interface Props {
    visible: boolean;
    player: Integrante | null;
    onClose: () => void;
}

export default function PlayerDetail({ visible, player, onClose, }: Props) {
    if (!player) return null;

    const formatDate = (date?: string) => {
        if (!date) return "No disponible";

        return new Date(date).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
        >
            <View className="flex-1 bg-black/50 justify-center p-4">
                <View className="bg-white rounded-2xl p-5 max-h-[90%]">

                    {/* Header */}
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-xl font-bold text-gray-800">
                            Detalle del Jugador
                        </Text>

                        <TouchableOpacity onPress={onClose}>
                            <Text className="text-red-500 font-bold text-lg">
                                Cerrar
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView>

                        {/* Avatar */}
                        <View className="items-center mb-4"> {player.foto ? (<Image source={{ uri: player.foto }}
                            className="w-32 h-32 rounded-full" />
                        ) : (
                            <View className="w-32 h-32 rounded-full bg-gray-300 justify-center items-center">
                                <Text className="text-gray-600">
                                    Sin foto
                                </Text>
                            </View>
                        )}
                        </View>

                        {/* Nombre */}
                        <Text className="text-2xl font-bold text-center text-gray-800">
                            {player.nombre} {player.apellido}
                        </Text>

                        {/* Estado */}
                        <View className="items-center my-4">
                            <View
                                className={`px-3 py-1 rounded-full ${player.activo
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                    }`}
                            >
                                <Text className="text-white font-semibold">
                                    {player.activo ? "Activo" : "Inactivo"}
                                </Text>
                            </View>
                        </View>

                        {/* Datos */}
                        <View className="gap-3">

                            <Text className="text-gray-800">
                                <Text className="font-bold">ID:</Text> {player.id}
                            </Text>

                            <Text className="text-gray-800">
                                <Text className="font-bold">
                                    Fecha de nacimiento:
                                </Text>{" "}
                                {formatDate(player.fechaNacimiento)}
                            </Text>

                            <Text className="text-gray-800">
                                <Text className="font-bold">
                                    Creado:
                                </Text>{" "}
                                {formatDate(player.createdAt)}
                            </Text>

                            <Text className="text-gray-800">
                                <Text className="font-bold">
                                    Actualizado:
                                </Text>{" "}
                                {formatDate(player.updatedAt)}
                            </Text>

                        </View>

                        {/* Roles */}
                        <View className="mt-5">
                            <Text className="font-bold text-lg text-gray-800 mb-2">
                                Roles
                            </Text>

                            <View className="flex-row flex-wrap gap-2">
                                {player.roles?.length ? (
                                    player.roles.map((role) => (
                                        <View
                                            key={role.id}
                                            className="bg-blue-500 px-3 py-1 rounded-full"
                                        >
                                            <Text className="text-white">
                                                {role.nombre}
                                            </Text>
                                        </View>
                                    ))
                                ) : (
                                    <Text className="text-gray-500">
                                        Sin roles asignados
                                    </Text>
                                )}
                            </View>
                        </View>

                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}