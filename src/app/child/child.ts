import { afterEveryRender, afterNextRender, Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
 @Input() title!: string
 
  constructor() {
    console.log("1. constructor Phase");
    afterNextRender(()=>{
      console.log("4. afterNextRender Phase")
    });

    afterEveryRender(()=>{
      console.log("5. afterEveryRender Phase")
    });
  }

  ngOnChanges(change: SimpleChanges) {
    console.log("2. ngOnChanges Phase", change)
  }

  ngOnInit() {
    console.log("3. ngOnInit Phase")
  }


  ngOnDestroy() {
    console.log("6. ngOnDestroy Phase")
  }
  
}
