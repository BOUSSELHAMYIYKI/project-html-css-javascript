var search_type_button = document.querySelectorAll  ('.search_type_button');
search_type_button.forEach ( search_btn => {
    search_btn.addEventListener ('click', () => {
        search_type_button.forEach ( btn => btn.classList.remove ('active'));
        search_btn.classList.add ('active');
    });
});