def aplicarDesconto(valor_total):
    if valor_total > 100.00:
        return valor_total * 0.90
    else:
        return valor_total

total_compra = 0.0

while True:
    try:
        valor_produto = float(input("Digite o valor do produto (ou 0 para finalizar a compra): "))
        if valor_produto == 0:
            break
        
        quantidade_produto = int(input("Digite a quantidade do produto: "))
        total_compra += valor_produto * quantidade_produto
    except ValueError:
        print("Entrada inválida. Por favor, digite um número.")

valor_final = aplicarDesconto(total_compra)

print(f"Valor total da compra antes do desconto: R$ {total_compra:.2f}")
print(f"Valor final da compra com desconto: R$ {valor_final:.2f}")