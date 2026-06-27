document.addEventListener('DOMContentLoaded', () => {
    
    const input = document.querySelector('#input');
    const output = document.querySelector('#output');
    const translateBtn = document.querySelector('#translateBtn');


    async function translateText() {
        const text = input.value;
        const safeText = encodeURIComponent(text);
        let email = 'wafawfawtg@gmail.com';
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);
        output.textContent = data.responseData.translatedText;
    }

    translateBtn.addEventListener('click', translateText)



    
});



