import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EncryptionService } from './services/encode.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'wedding-theme';

  isScrolled = false;

  activeSection: string = 'home'; // default section

  showAll = false;
  visibleImages: string[] = [];
  private galleryInterval: any;
  selectedAmenity = 0;



  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    this.isScrolled = scrollY > 50; // adjust threshold if needed
  }

  images: string[] = [
    'assets/About/img1.jpg',
    // 'assets/About/img2.jpg',
    'assets/About/img3.jpg',
    'assets/About/img4.jpg'
  ];

  galleryImages = [
    'assets//img/img/Gallery Photos/gallery-image1.jpg',
    'assets//img/img/Gallery Photos/gallery-image2.jpg',
    'assets//img/img/Gallery Photos/gallery-image3.jpg',
    'assets//img/img/Gallery Photos/gallery-image4.jpg',
    'assets//img/img/Gallery Photos/gallery-image5.jpg',
    'assets//img/img/Gallery Photos/gallery-image6.jpg',
    'assets//img/img/Gallery Photos/gallery-image7.jpg',
    'assets//img/img/Gallery Photos/gallery-image8.jpg',
    'assets//img/img/Gallery Photos/gallery-image9.jpg',
    'assets//img/img/Gallery Photos/gallery-image10.jpg',
    'assets//img/img/Gallery Photos/gallery-image11.jpg'
  ];

  amenities = [
    {
      name: '72” Round Tables (8)',
      image: 'assets/amenities/img1.jpg',
      description: 'Elegant round tables perfect for guest seating and dining.'
    },
    {
      name: '70” Buffet Tables (2)',
      image: 'assets/amenities/img2.jpg',
      description: 'Spacious buffet tables ideal for serving your delicious menu.'
    },
    {
      name: 'Event Chairs (40)',
      image: 'assets/amenities/img3.jpg',
      description: 'Comfortable seating with stylish event design appeal.'
    },
    {
      name: 'Round White Linens (9)',
      image: 'assets/amenities/img4.jpg',
      description: 'Premium white linens adding charm and elegance to your tables.'
    },
    {
      name: '2 Restrooms (Handicap Accessible)',
      image: 'assets/amenities/img5.jpg',
      description: 'Clean and accessible restrooms for guests’ comfort.'
    },
    {
      name: 'Kitchenette Area',
      image: 'assets/amenities/img6.jpg',
      description: 'Fully equipped kitchenette for convenient event preparations.'
    }
  ];


  currentImage: string = this.images[0];
  private imageIndex = 0;
  private intervalId: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private encryption: EncryptionService
  ) { }


  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {
      const enc = params.get('_gl');
      if (enc) {
        const decoded = this.encryption.decrypt(enc);
        if (decoded) {
          // console.log('✅ Decoded route:', decoded);
          // Do NOT navigate again, just decode
        } else {
          console.warn('⚠️ Invalid encryption');
        }
      }
    });

    this.startImageRotation();

    setInterval(() => {
      const first = this.galleryImages.shift(); // remove first image
      if (first) this.galleryImages.push(first); // add it to end
    }, 2000);

    this.visibleImages = this.galleryImages.slice(0, 8);

    // Auto reorder animation (optional)
    this.galleryInterval = setInterval(() => {
      const first = this.galleryImages.shift();
      if (first) this.galleryImages.push(first);

      // Update visible set (respecting showAll toggle)
      this.visibleImages = this.showAll
        ? [...this.galleryImages]
        : this.galleryImages.slice(0, 8);
    }, 2000);

    this.currentAmenity = this.amenities[0];
    this.currentAmenityImage = this.currentAmenity.image;
  }


  toggleShowMore() {
    this.showAll = !this.showAll;
    this.visibleImages = this.showAll
      ? [...this.galleryImages]
      : this.galleryImages.slice(0, 8);
  }

  ngOnDestroy() {
    clearInterval(this.galleryInterval);
  }

  trackByIndex(index: number): number {
    return index;
  }
  showSectionAbout(section: string, event: Event) {
    event.preventDefault();
    this.activeSection = section;

    // Restart image rotation only if "about" is selected
    if (section === 'about') {
      this.startImageRotation();
    } else {
      clearInterval(this.intervalId);
    }
  }

  startImageRotation() {
    clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.imageIndex = (this.imageIndex + 1) % this.images.length;
      this.currentImage = this.images[this.imageIndex];
    }, 1000); // every 1 second
  }

  // @HostListener('window:scroll', [])
  // onWindowScroll() {
  //   this.isScrolled = window.scrollY > 50;
  // }


  goTo(page: string, event: Event): void {
    event.preventDefault();
    const encrypted = this.encryption.encrypt(page);
    // console.log('🔐 Encrypted value:', encrypted);
    // This will now appear in the browser URL
    this.router.navigate(['/' + page], { queryParams: { _gl: encrypted } });
  }

  showSection(section: string, event: Event) {
    event.preventDefault();
    this.activeSection = section;
  }

  scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  trackByFn(index: number, item: string) {
    return item; // improves performance and keeps smooth animations
  }

  selectAmenity(index: number) {
    this.selectedAmenity = index;
  }

  currentAmenity = this.amenities[0];
  currentAmenityImage = this.currentAmenity.image;

  changeAmenity(amenity: any) {
    this.currentAmenity = amenity;
    this.currentAmenityImage = amenity.image;
  }


  submitBooking() {
  alert('Your booking details have been submitted successfully!');
}

}
