import { FormProvider, useForm } from "react-hook-form";
import { View } from "react-native";
import { Botao } from "../components/botao";
import { Input } from "../components/input";

export default function Index() {

  const form = useForm()

  const enviar = (dados: any) => {
    console.log(dados);

  }

  return (
    <View
      style={{
        // flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Botao
        label="Botão customizado"
        onPress={() => console.log('CLICOU')}
      />

      <FormProvider {...form}>
        <Input
          nome="produto"
          label="Produto"
          keyboardType="default"
          placeholder="Informe o nome do produto"
          obrigatorio
        />
        <Input
          nome="valor"
          label="Valor"
          keyboardType="default"
          placeholder="Informe o nome do produto"
          obrigatorio
        />
        <Botao
          label="Enviar"
          onPress={form.handleSubmit(enviar)}
        />
      </FormProvider>
    </View>
  );
}
