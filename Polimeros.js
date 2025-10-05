// Proceso de reciclaje con barra de progreso
document.getElementById('recycleBtn').addEventListener('click', function() {
    const progressContainer = document.getElementById('progressContainer');
    const progressBar = document.getElementById('progress');
    const progressStatus = document.getElementById('progressStatus');
    
    // Mostrar contenedor de progreso
    progressContainer.style.display = 'block';
    this.disabled = true;
    this.textContent = '🔄 Procesando...';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + '%';
        
        // Actualizar estados según el progreso
        if (progress <= 33) {
            progressStatus.textContent = ' Recolectando polímeros...';
        } else if (progress <= 66) {
            progressStatus.textContent = 'Triturando material...';
        } else {
            progressStatus.textContent = 'Extrusión y formación...';
        }
        
        // Completado al 100%
        if (progress >= 100) {
            clearInterval(interval);
            progressStatus.innerHTML = ' <strong>¡Reciclaje completado!</strong>';
            this.textContent = '🔄 Reiniciar';
            this.disabled = false;
            
            // Reiniciar al hacer clic de nuevo
            this.onclick = function() {
                location.reload();
            };
        }
    }, 50);
});