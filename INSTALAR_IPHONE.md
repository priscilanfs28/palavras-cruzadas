# Instalar no iPhone como app

Este projeto agora tem um app iOS nativo gerado com Capacitor.

## Requisitos

- Mac com Xcode completo instalado pela App Store.
- iPhone conectado por cabo ou pareado no Xcode.
- Apple Account logada no Xcode.

## Passo a passo

1. Instale o Xcode completo pela App Store.
2. Abra o projeto `ios/App/App.xcodeproj` no Xcode.
3. No Xcode, selecione o target `App`.
4. Abra a aba `Signing & Capabilities`.
5. Marque `Automatically manage signing`.
6. Em `Team`, escolha sua Apple Account.
7. Se o Xcode pedir, ajuste o `Bundle Identifier` para algo unico, por exemplo:
   `com.priscilanfs.candyletras`.
8. Conecte o iPhone e desbloqueie a tela.
9. No topo do Xcode, escolha seu iPhone como destino.
10. Clique em Run.

Depois disso o app `Candy Letras` aparece instalado no iPhone.

## Atualizar o app depois de mudar o jogo

Rode:

```bash
npm run sync:ios
```

Depois abra novamente no Xcode e clique em Run.

## Observacao importante

Sem Xcode e assinatura Apple, o iPhone nao instala um app nativo diretamente a partir de um ZIP. Para distribuir para outras pessoas sem cabo, use TestFlight ou App Store.
