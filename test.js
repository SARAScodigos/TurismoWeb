lista = ['Puno', 'Lima', 'Cusco', 'Arequipa'];
content = document.getElementById('container');
if (content){
    content.innerHTML=`<select> Elgir una opcion </select>`;
    content.c='select';
    lista.foreach ((ciudad, idx) => {
        content.innerHTML=`<option value= ${ciudad} id=${idx}> ${ciudad} </option>`;
    })
    document.body.appendChild(content);
}
