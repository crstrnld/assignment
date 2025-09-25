document.getElementById('calculateBtn').addEventListener('click', function() {
    const birthdate = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('result');

    if (!birthdate) {
        resultDiv.textContent = "Please select your birth date!";
        return;
    }

    const today = moment();
    const birthMoment = moment(birthdate);

    // Hitung tahun penuh
    const years = today.diff(birthMoment, 'years');
    birthMoment.add(years, 'years');

    // Hitung sisa bulan
    const months = today.diff(birthMoment, 'months');
    birthMoment.add(months, 'months');

    // Hitung sisa hari
    const days = today.diff(birthMoment, 'days');

    resultDiv.textContent = `Your age is ${years} years, ${months} months, and ${days} days.`;
});
