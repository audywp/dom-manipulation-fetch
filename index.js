// async function getPosts() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts');
//   const data = await response.json();

//   const divTableContent = document.getElementById('table-content');
//   const buttonCreateTodo = document.getElementById('create-new-todo');

//   buttonCreateTodo.addEventListener('click', () => {
//     const tableRow = document.createElement('div');
//     tableRow.className = 'table-flex';
//     const tableDescriptionId = document.createElement('div');
//     tableDescriptionId.className = 'table-id';
//     const tableDescriptionTitle = document.createElement('div');
//     tableDescriptionTitle.className = 'table-title';
//     const tableDescriptionDescription = document.createElement('div');
//     tableDescriptionDescription.className = 'table-body';

//     tableDescriptionId.innerText = 101;
//     tableDescriptionTitle.innerText = 'makan nasi goreng';
//     tableDescriptionDescription.innerText =
//       'Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ea consectetur odio et id? Corporis aspernatur, nesciunt molestiae rerum nemo impedit, vitae amet sit eos excepturi velit eaque veritatis explicabo!';

//     tableRow.appendChild(tableDescriptionId);
//     tableRow.appendChild(tableDescriptionTitle);
//     tableRow.appendChild(tableDescriptionDescription);

//     divTableContent.appendChild(tableRow);
//   });

//   data.forEach((post) => {
//     const tableRow = document.createElement('div');
//     tableRow.className = 'table-flex';
//     const tableDescriptionId = document.createElement('div');
//     tableDescriptionId.className = 'table-id';
//     const tableDescriptionTitle = document.createElement('div');
//     tableDescriptionTitle.className = 'table-title';
//     const tableDescriptionDescription = document.createElement('div');
//     tableDescriptionDescription.className = 'table-body';

//     tableDescriptionId.innerText = post.id;
//     tableDescriptionTitle.innerText = post.title;
//     tableDescriptionDescription.innerText = post.body;

//     tableRow.appendChild(tableDescriptionId);
//     tableRow.appendChild(tableDescriptionTitle);
//     tableRow.appendChild(tableDescriptionDescription);

//     divTableContent.appendChild(tableRow);
//   });
// }

const prompt = require('prompt-sync')();

const title = prompt('Masukan judul todo: ');
console.log(title);
