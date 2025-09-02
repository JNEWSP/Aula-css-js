document.getElementById('numberForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const numberA = parseFloat(document.getElementById('numberA').value);
    const numberB = parseFloat(document.getElementById('numberB').value);
    const messageElement = document.getElementById('message');
    
    // Validação se os campos estão preenchidos
    if (isNaN(numberA) || isNaN(numberB)) {
        messageElement.textContent = 'Por favor, preencha ambos os campos com números válidos.';
        messageElement.className = 'message error';
        return;
    }
    
    // Validação principal: B deve ser maior que A
    if (numberB > numberA) {
        messageElement.textContent = `Formulário válido! ${numberB} é maior que ${numberA}.`;
        messageElement.className = 'message success';
    } else {
        messageElement.textContent = `Formulário inválido! ${numberB} não é maior que ${numberA}.`;
        messageElement.className = 'message error';
    }
});