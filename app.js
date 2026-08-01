const moodOptions = document.querySelectorAll('.mood-option');
    moodOptions.forEach((option) => {
      option.addEventListener('click', () => {
        moodOptions.forEach((item) => item.setAttribute('aria-pressed', String(item === option)));
      });
    });
    const resultScreen = document.querySelector('.result-screen');
    const resultArt = document.querySelector('.result-art');
    document.querySelector('.choose-button').addEventListener('click', () => {
      const selectedMood = [...moodOptions].find((item) => item.getAttribute('aria-pressed') === 'true')?.dataset.mood;
      const resultByMood = {
        casual: { src: 'svg/222.svg', alt: '推荐结果：速冻饺子' },
        indecisive: { src: 'svg/111.svg', alt: '推荐结果：肠粉' },
        treat: { src: 'svg/333.svg', alt: '推荐结果：羊蝎子' }
      };
      const selectedResult = resultByMood[selectedMood] || resultByMood.treat;
      resultArt.src = selectedResult.src;
      resultArt.alt = selectedResult.alt;
      document.querySelector('.share-overlay').classList.remove('is-visible');
      document.querySelector('.retry-overlay').classList.remove('is-visible');
      resultScreen.classList.add('is-visible');
    });
    document.querySelector('.back-button').addEventListener('click', () => {
      document.querySelector('.share-overlay').classList.remove('is-visible');
      document.querySelector('.retry-overlay').classList.remove('is-visible');
      resultScreen.classList.remove('is-visible');
    });
    document.querySelector('.reselect-button').addEventListener('click', () => {
      document.querySelector('.share-overlay').classList.remove('is-visible');
      const retryArt = document.querySelector('.retry-art');
      const retryByResult = {
        'svg/222.svg': 'svg/11111.svg',
        'svg/111.svg': 'svg/22222.svg',
        'svg/333.svg': 'svg/33333.svg'
      };
      retryArt.src = retryByResult[resultArt.getAttribute('src')] || 'svg/11111.svg';
      document.querySelector('.retry-overlay').classList.add('is-visible');
    });
    document.querySelector('.retry-back-button').addEventListener('click', () => {
      document.querySelector('.retry-overlay').classList.remove('is-visible');
    });
    document.querySelector('.retry-confirm-button').addEventListener('click', () => {
      document.querySelector('.retry-overlay').classList.remove('is-visible');
      document.querySelector('.share-overlay').classList.remove('is-visible');
      resultScreen.classList.remove('is-visible');
    });
    const shareOverlay = document.querySelector('.share-overlay');
    document.querySelector('.share-button').addEventListener('click', () => {
      const shareArt = document.querySelector('.share-art');
      const shareByResult = {
        'svg/222.svg': 'svg/1111.svg',
        'svg/111.svg': 'svg/2222.svg',
        'svg/333.svg': 'svg/3333.svg'
      };
      shareArt.src = shareByResult[resultArt.getAttribute('src')] || 'svg/1111.svg';
      shareOverlay.classList.add('is-visible');
    });
    document.querySelector('.close-share-button').addEventListener('click', () => {
      shareOverlay.classList.remove('is-visible');
    });
