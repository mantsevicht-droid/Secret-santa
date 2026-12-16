function generateSecretSantaPairs(arr) {
  const shuffledArr = arr.slice();
  for (let i = shuffledArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArr[i], shuffledArr[j]] = [shuffledArr[j], shuffledArr[i]];
  }

  const pairs = {};
  for (let i = 0; i < arr.length; i++) {
    pairs[arr[i]] = shuffledArr[i % arr.length];
  }

  for (const person in pairs) {
    if (person === pairs[person]) {
      return generateSecretSantaPairs(arr);
    }
  }

  return pairs;
}

document.getElementById('generateButton').addEventListener('click', function () {
  const rawInput = document.getElementById('namesInput').value;
  
  // Разбиваем по переносу строки или запятой, убираем пробелы и дубликаты
  const people = [...new Set(
    rawInput
      .split(/[\n,]+/)
      .map(name => name.trim())
      .filter(name => name.length > 0)
  )];

  const resultElement = document.getElementById('result');

  if (people.length < 2) {
    resultElement.innerHTML = '<p style="color: #C3040B;">Please enter at least 2 unique names!</p>';
    return;
  }

  const pairs = generateSecretSantaPairs(people);

  resultElement.innerHTML = '<h2>Secret Santa Pairs:</h2>';

  for (const person in pairs) {
    const pairElement = document.createElement('p');
    pairElement.textContent = `${person} ➔ ${pairs[person]}`;
    resultElement.appendChild(pairElement);
  }
});
