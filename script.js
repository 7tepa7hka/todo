const TextinInpute = document.querySelector(".InputText");
const AddB = document.querySelector(".Add");
const Conr2 = document.querySelector(".conr2");
const kol4 = document.querySelector(".kol4");

let Schet = 0;

AddB.addEventListener("click", (e) => {
  e.preventDefault();

  if (TextinInpute.value != "") {
    Conr2.innerHTML += `
      <div class="for-todo">
          <div class="kol1">
            <p class="kol2">${TextinInpute.value}</p>
          </div>

          <button class="kol3">X</button>
      </div>
    `;

    Schet++;

    kol4.innerHTML = `
      <p class="kol5"> Общее количество To-Do: ${Schet}</p>
    `;
  } else {
    prompt("Please Add Something");
  }
});
