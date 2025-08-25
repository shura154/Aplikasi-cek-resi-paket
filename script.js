// API Configuration
const API_KEY = "demo"; // Free tier key
const BASE_URL = "https://api.binderbyte.com/v1/track";

// DOM Elements
const trackBtn = document.getElementById("track-btn");
const courierSelect = document.getElementById("courier");
const trackingNumberInput = document.getElementById("tracking-number");
const errorMessage = document.getElementById("error-message");
const resultSection = document.getElementById("result-section");
const loadingSection = document.getElementById("loading");
const errorState = document.getElementById("error-state");
const historyContainer = document.getElementById("history-container");
const summaryCard = document.getElementById("summary-card");
const tryAgainBtn = document.getElementById("try-again-btn");
 // Event Listeners
        trackBtn.addEventListener('click', trackPackage);
        tryAgainBtn.addEventListener('click', resetForm);
        trackingNumberInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') trackPackage();
        });
        
        // Track Package Function
        async function trackPackage() {
            const courier = courierSelect.value;
            const trackingNumber = trackingNumberInput.value.trim();
            
            // Validation
            if (!courier) {
                showError('Silakan pilih kurir');
                return;
            }
        }
         if (!trackingNumber) {
           showError("Silakan masukkan nomor resi");
           return;
         }
         // Clear previous results and errors
            clearResults();
            hideError();
            
            // Show loading state
            loadingSection.classList.remove('hidden');
             // Clear previous results and errors
            clearResults();
            hideError();
            
            // Show loading state
            loadingSection.classList.remove('hidden');
            try {
                // Call API
                const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&courier=${courier}&awb=${trackingNumber}`);
                
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                
                const data = await response.json();
                
                // Check if data exists
                if (data.status !== '200' || !data.data) {
                    throw new Error('Data tidak ditemukan');
                }
                // Display results
                displayResults(data.data);
            } catch (error) {
                console.error('Error:', error);
                showErrorState();
            } finally {
                loadingSection.classList.add('hidden');
            }
            // Display Results Function
        function displayResults(data) {
            const { summary, history } = data;
            
            // Update summary card
            document.getElementById('summary-awb').textContent = summary.awb;
            document.getElementById('summary-courier').textContent = summary.courier.toUpperCase();
            document.getElementById('summary-status').textContent = summary.status;
            document.getElementById('summary-date').textContent = formatDate(summary.date);
            summaryCard.classList.remove('hidden');}
            // Update last updated time
            document.getElementById('last-updated').textContent = `Diperbarui: ${new Date().toLocaleTimeString()}`;
            
            // Display history
            historyContainer.innerHTML = '';
            history.forEach((item, index) => {
                const historyItem = document.createElement('div');
                historyItem.className = 'border-l-2 border-blue-200 pl-4 relative pb-4 slide-down';
                historyItem.style.animationDelay = `${index * 0.1}s`;})
                 if (index === 0) {
                    historyItem.innerHTML = `
                        <div class="absolute w-4 h-4 bg-blue-600 rounded-full -left-2 top-0"></div>
                        <p class="text-sm font-medium text-blue-600 mb-1">${item.desc}</p>
                    `;
                } else {
                    historyItem.innerHTML = `
                        <div class="absolute w-3 h-3 bg-blue-200 rounded-full -left-1.5 top-0.5"></div>
                        <p class="text-sm font-medium text-gray-600 mb-1">${item.desc}</p>
                    `;
                }
                
                historyItem.innerHTML += `
                    <p class="text-xs text-gray-500">${formatDate(item.date)}</p>
                    ${item.location ? `<p class="text-xs text-gray-500 mt-1"><i class="text-gray-400">${item.location}</i></p>` : ''}
                `;
                
                historyContainer.appendChild(historyItem);
            // Show result section
            resultSection.classList.remove('hidden');
            // Helper Functions
        function formatDate(dateString) {
            const options = { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit',
                timeZone: 'Asia/Jakarta' 
            };
            return new Date(dateString).toLocaleDateString('id-ID', options);
        }
        
        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.classList.remove('hidden');
        }
        
        function hideError() {
            errorMessage.classList.add('hidden');
        }
        function showErrorState() {
          errorState.classList.remove("hidden");
          resultSection.classList.add("hidden");
        }

        function clearResults() {
          resultSection.classList.add("hidden");
          errorState.classList.add("hidden");
          summaryCard.classList.add("hidden");
          historyContainer.innerHTML = "";
        }

        function resetForm() {
          clearResults();
          errorState.classList.add("hidden");
        }
        function showErrorState() {
          errorState.classList.remove("hidden");
          resultSection.classList.add("hidden");
        }

        function clearResults() {
          resultSection.classList.add("hidden");
          errorState.classList.add("hidden");
          summaryCard.classList.add("hidden");
          historyContainer.innerHTML = "";
        }

        function resetForm() {
          clearResults();
          errorState.classList.add("hidden");
        }