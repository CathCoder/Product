import { Component, OnInit } from '@angular/core';
import { veg } from './vege';
import { fruits } from './fruits';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  fruitList: fruits[] = [];
  name: string = 'Catherine';
  filteredList: fruits[] = [];

  // State for checkboxes
  showFruits = false;
  showVegetables = false;

  ngOnInit() {
    this.getData();
    this.updateFilteredList(); // Initially display all items
  }

  getData() {
    this.fruitList = [
      { fruitName: "apple", t: 'f' },
      { fruitName: "grapes", t: 'f' },
      { fruitName: "papaya", t: 'f' },
      { vegeName: "carrot", t: 'v' },
      { vegeName: "tomato", t: 'v' },
      { vegeName: "brinjal", t: 'v' }
    ];
  }
  updateFilteredList() {
    if (this.showFruits && this.showVegetables) {
      this.filteredList = this.fruitList;
    } else if (this.showFruits) {
      this.filteredList = this.fruitList.filter(item => item.t === 'f');
    } else if (this.showVegetables) {
      this.filteredList = this.fruitList.filter(item => item.t === 'v');
    } else {
      this.filteredList = [];
    }
  }

  // Toggle the checkbox states and update the filtered list
  toggleCheckbox(type: string) {
    if (type === 'fruits') {
      this.showFruits = !this.showFruits;
    } else if (type === 'vegetables') {
      this.showVegetables = !this.showVegetables;
    }
    this.updateFilteredList(); // Update the list based on new states
  }

submit(){
  //logics
}

}
