import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where, } from 'firebase/firestore';
import React, { useState, useEffect } from 'react';
import { Text, View, TextInput, Pressable, FlatList, Image, Button } from "react-native";
import { db, auth } from '../../firebaseConfig';
import { signOut } from "firebase/auth";

export default function App({ usuario }) {
    const [livro, setLivro] = useState<any[]>([]);
    const [novoTitulo, setNovoTitulo] = useState("");
    const [novoAutor, setNovoAutor] = useState("");

    // Leitura em tempo real
    useEffect(() => {

        const user = auth.currentUser;
        if (!user) {
            return;
        }

        const q = query(
            collection(db, "livros"),
            where("uid", "==", user.uid)

        );

        const consulta = onSnapshot(q, (snapshot) => {
            const lista: any[] = [];
            snapshot.forEach((doc) => {
                lista.push({ id: doc.id, ...doc.data() });
            });
            setLivro(lista);
        });
        return () => consulta();
    }, []);

    // Criar mensagem
    const adicionarLivro = async () => {
        if (novoTitulo.trim() === "" || novoAutor.trim() === "") return;
        try {
            await addDoc(collection(db, "livros"), {
                titulo: novoTitulo,
                autor: novoAutor,
                uid: usuario.uid, //associa o user
            });
            setNovoTitulo("");
            setNovoAutor("");
        } catch (error) {
            console.log("Erro: " + error);
        }
    };

    // Atualizar mensagem
    const atualizarMensagem = async (id: string) => {
        const docRef = doc(db, "mensagens", id);
        await updateDoc(docRef, { texto: "Atualizado!" });
    };

    // Deletar mensagem
    const deletarLivro = async (id: string) => {
        const docRef = doc(db, "livros", id);
        await deleteDoc(docRef);
    };

    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: "#144d40" }}>
            <Text style={{ alignSelf: "center", flex: 0, fontSize: 30, fontWeight: "bold", marginBottom: 20, color: "white" }}>
                Sua Biblioteca
            </Text>
            <Image style={{ alignSelf: "center", width: 200, height: 200 }} source={require("../../assets/Pablo.png")}></Image>

            <TextInput
                placeholder='Digite o Titulo...'
                placeholderTextColor={"white"}
                value={novoTitulo}
                onChangeText={setNovoTitulo}
                style={{
                    borderWidth: 1,
                    borderColor: "white",
                    color: "white",
                    padding: 5,
                    marginBottom: 10,
                    borderRadius: 5,
                }}
            />
            <TextInput
                placeholder='Digite o Autor...'
                placeholderTextColor={"white"}
                value={novoAutor}
                onChangeText={setNovoAutor}
                style={{
                    borderWidth: 1,
                    borderColor: "white",
                    color: "white",
                    padding: 5,
                    marginBottom: 10,
                    borderRadius: 5,
                }}
            />
            <Pressable style={{
                width: 200, borderRadius: 10, padding: 4, marginBottom: 30, justifyContent: 'center', alignItems: 'center', alignContent: 'center', backgroundColor: 'lightgreen'
            }} onPress={adicionarLivro}><Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>Adicionar Livro</Text></Pressable>
            <FlatList
                data={livro}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: 10,
                            borderColor: "lightgreen",
                            backgroundColor: "#1c6e5c",
                            borderRadius: 8,
                            marginBottom: 10,
                        }}
                    >
                        <View style={{flexDirection: "column"}}>
                        <View style={{flexDirection: "row"}}>
                            <Text style={{ color: "white", fontWeight: "bold", marginRight: 6 }}>Título:</Text>
                            <Text style={{ color: "white", marginBottom: 5 }}>{item.titulo}</Text>
                        </View>
                        <View style={{flexDirection: "row"}}>
                            <Text style={{ color: "white", fontWeight: "bold", marginRight: 6 }}>Autor:</Text>
                            <Text style={{ color: "white" }}>{item.autor}</Text>
                        </View>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                            <Pressable onPress={() => atualizarMensagem(item.id)}>
                                <Image
                                    style={{ width: 30, height: 30, marginRight: 15 }}
                                    source={require('../../assets/botao-editar.png')}
                                />
                            </Pressable>
                            <Pressable onPress={() => deletarLivro(item.id)}>
                                <Image
                                    style={{ width: 30, height: 30 }}
                                    source={require('../../assets/remover-arquivo.png')}
                                />
                            </Pressable>
                        </View>
                    </View>
                )}
            />

            <Pressable style={{
                width: 100, borderRadius: 10, padding: 4, marginBottom: 30, justifyContent: 'center', alignItems: 'center', alignContent: 'center', backgroundColor: 'lightgreen'
            }} onPress={() => signOut(auth)}><Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>SAIR</Text></Pressable>
        </View>
    )
}
