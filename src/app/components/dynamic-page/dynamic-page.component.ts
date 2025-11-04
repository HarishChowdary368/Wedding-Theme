import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-dynamic-page',
  templateUrl: './dynamic-page.component.html',
  styleUrls: ['./dynamic-page.component.scss']
})
export class DynamicPageComponent implements OnInit {
  decodedPage = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const encoded = this.route.snapshot.paramMap.get('encoded');
    if (encoded) {
      try {
        // decode Base64 string
        const decoded = atob(encoded);
        this.decodedPage = decoded;
        // redirect to the actual decoded route
        this.router.navigate(['/' + decoded]);
      } catch (e) {
        console.error('Invalid encoded route:', e);
      }
    }
  }

}
