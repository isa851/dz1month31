function checkPhone() {
  const phone = document.getElementById("phone").value.trim();

  const re = /^\+996\s\d{3}\s\d{3}\s\d{3}$/;

  const result = document.getElementById("result");

  if (re.test(phone)) {
    result.textContent = "Верно молодец ";
    result.style.color = "green";
  } else {
    result.textContent = " Неверно ты лох ";
    result.style.color = "red";
  }
}
