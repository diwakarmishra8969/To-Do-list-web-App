 const input = document.getElementById('input');
const addBtn = document.getElementById('btn');
const list = document.getElementById('list');

        // try to load saved todos from localstorage (if any)
        const saved = localStorage.getItem('todos'); //gets the stored string from localStorage.
        const todos = saved ? JSON.parse(saved) : [];
        // If saved exists → convert it to array using JSON.parse(saved).
        // If saved does NOT exist → create a new empty array.

        function saveTodos() {
            localStorage.setItem('todos', JSON.stringify(todos));
        }
        // create a dom node for a todo object and append it to list
        function createTodoNode(todo, index) {
            const li = document.createElement('li');
            // checkbox to toggle completion
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = !!todo.completed;
            checkbox.addEventListener('change', () => {
                todo.completed = checkbox.checked;
                //todo visual feedback :strike -through when completed
                textspan.style.textDecoration = todo.completed ?
                    'line-through' : '';
                saveTodos();
            })

            // text of the todo 
            const textspan = document.createElement('span');
            textspan.textContent = todo.text;
            textspan.style.margin = '0 8px';
            if (todo.completed) {
                textspan.style.textDecoration = 'line-through';
            }

            // Delete Todo Button
            const delBtn = document.createElement('button');
            delBtn.textContent = 'Delete';
            delBtn.addEventListener('click', () => {
                todos.splice(index, 1);
                render();
                saveTodos();
            })

            li.appendChild(checkbox);
            li.appendChild(textspan);
            li.appendChild(delBtn);
            return li;
        }

        // render the whole todo list from todos array
        function render() {
            list.innerHTML = '';

            // recreate eachitem
            todos.forEach((todo, index) => {
                const node = createTodoNode(todo, index);
                list.appendChild(node);
            });
        }

        function addTodo() {
            const text = input.value.trim();
            if (!text) {
                return;
            }

            // push a new todo object
            todos.push({ text: text, completed: false });
            input.value = '';
            render();
            saveTodos();
        }

        addBtn.addEventListener('click', addTodo);
        render();
