import React from "react"
import { View, Text } from "react-native"

export default function ListaDeProdutos() {

    const produto = [

        {
            nome: "Arroz",
            preco: 25,
            datadevalidade: "15/04/2028",
            quantidade: 10
        },

        {
            nome: "Feijão",
            preco: 27,
            datadevalidade: "12/03/2027",
            quantidade: 15
        },

        {
            nome: "Iogurte",
            preco: 16,
            datadevalidade: "21/05/2026",
            quantidade: 23
        },

        {
            nome: "Leite",
            preco: 8,
            datadevalidade: "30/07/2026",
            quantidade: 9
        }

    ];

    return (

        <View style={{ marginTop: 50 }}>

            {produto.map((produto, id) => (

                <View key={id}>

                    <Text>Nome: {produto.nome}</Text>

                    <Text>Preço: R$ {produto.preco}</Text>

                    <Text>Validade: {produto.datadevalidade}</Text>

                    <Text>Quantidade: {produto.quantidade}</Text>

                </View>

            ))}

        </View>

    )
}