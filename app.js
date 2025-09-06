angular.module('taskManagerApp', [])
    .controller('TaskController', ['$window', function($window) {
        const vm = this;

        vm.newTask = '';
        vm.editTaskName = '';
        vm.editingIndex = null;

        vm.tasks = JSON.parse($window.localStorage.getItem('tasks')) || [];

        function saveTasks() {
            $window.localStorage.setItem('tasks', JSON.stringify(vm.tasks));
        }

        vm.addTask = function() {
            if (vm.newTask.trim() !== '') {
                vm.tasks.push({ name: vm.newTask, completed: false });
                vm.newTask = '';
                saveTasks();
            }
        };

        vm.deleteTask = function(index) {
            vm.tasks.splice(index, 1);
            saveTasks();
        };

        vm.editTask = function(index) {
            vm.editingIndex = index;
            vm.editTaskName = vm.tasks[index].name;
        };

        vm.updateTask = function() {
            if (vm.editTaskName.trim() !== '') {
                vm.tasks[vm.editingIndex].name = vm.editTaskName;
                vm.editingIndex = null;
                vm.editTaskName = '';
                saveTasks();
            }
        };

        vm.cancelEdit = function() {
            vm.editingIndex = null;
            vm.editTaskName = '';
        };
    }]);
