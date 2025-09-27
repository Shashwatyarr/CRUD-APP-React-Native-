import { View, TextInput, Pressable, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import todosData from "../data/todo";

export default function Index() {
  const [todos, setTodos] = useState(todosData.sort((a, b) => a.id - b.id));
  const [inputText, setInputText] = useState("");

  // Add new todo
  const addTodo = () => {
    if (inputText.trim()) {
      const newId = todos.length > 0 ? Math.max(...todos.map(todo => todo.id)) + 1 : 1;
      setTodos([{ id: newId, title: inputText, completed: false }, ...todos]);
      setInputText("");
    }
  };

  // Toggle completed status
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Remove todo
  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Input Field */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add a new todo"
          style={styles.input}
          placeholderTextColor="grey"
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable onPress={addTodo} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      {/* Todo List */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={item.completed ? styles.todoTitleCompleted : styles.todoTitle}>
              {item.title}
            </Text>
            <View style={styles.todoButtons}>
              <Pressable onPress={() => toggleTodo(item.id)}>
                <Text style={styles.toggleButton}>Toggle</Text>
              </Pressable>
              <Pressable onPress={() => removeTodo(item.id)}>
                <Text style={styles.removeButton}>Remove</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = {
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: "lightblue" 
  },
  inputContainer: { 
    flexDirection: "row", 
    marginBottom: 20, 
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 55 // fixed height for tall input
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingHorizontal: 12,
    paddingVertical: 10,
    height: "100%", // fill container height
    borderRadius: 12
  },
  addButton: {
    backgroundColor: "#5A67F2",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4
  },
  addButtonText: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 16 
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  todoTitle: {
    fontSize: 16,
    color: "#333"
  },
  todoTitleCompleted: {
    fontSize: 16,
    color: "#a1a1a1",
    textDecorationLine: "line-through"
  },
  todoButtons: { 
    flexDirection: "row"
  },
  toggleButton: {
    marginRight: 12,
    color: "#5A67F2",
    fontWeight: "600"
  },
  removeButton: {
    color: "#E53E3E",
    fontWeight: "600"
  }
};
