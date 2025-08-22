def analisar_dados():
    """
    Coleta dados de altura e gênero de 15 pessoas e exibe estatísticas.
    """
    dados_pessoas = []

    # Coleta os dados de 15 pessoas
    for i in range(15):
        print(f"\nColetando dados da pessoa {i + 1}:")

        while True:
            try:
                altura = float(input("Digite a altura (em metros): "))
                if altura <= 0:
                    print("Por favor, digite uma altura válida.")
                else:
                    break
            except ValueError:
                print("Entrada inválida. Por favor, digite um número.")

        while True:
            genero = input("Digite o gênero (M para Masculino, F para Feminino): ").upper()
            if genero in ['M', 'F']:
                break
            else:
                print("Entrada inválida. Por favor, digite 'M' ou 'F'.")

        dados_pessoas.append({'altura': altura, 'genero': genero})

    # Processa os dados
    alturas = [p['altura'] for p in dados_pessoas]
    maior_altura = max(alturas)
    menor_altura = min(alturas)

    alturas_masculino = [p['altura'] for p in dados_pessoas if p['genero'] == 'M']

    if alturas_masculino:
        media_altura_masculino = sum(alturas_masculino) / len(alturas_masculino)
    else:
        media_altura_masculino = 0

    num_feminino = sum(1 for p in dados_pessoas if p['genero'] == 'F')

    # Exibe os resultados
    print("\n--- Resultados ---")
    print(f"Maior altura do grupo: {maior_altura:.2f} m")
    print(f"Menor altura do grupo: {menor_altura:.2f} m")
    print(f"Média de altura das pessoas do gênero Masculino: {media_altura_masculino:.2f} m")
    print(f"Número de pessoas do gênero Feminino: {num_feminino}")


# Executa o programa
analisar_dados()