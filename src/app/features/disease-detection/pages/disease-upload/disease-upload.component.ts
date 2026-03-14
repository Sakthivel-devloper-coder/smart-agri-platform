import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-disease-upload',
  templateUrl: './disease-upload.component.html',
  styleUrls: ['./disease-upload.component.scss']
})
export class DiseaseUploadComponent {
  @ViewChild('fileInput') fileInput!: ElementRef;
  
  currentView: 'home' | 'camera' | 'result' = 'home';
  selectedImage: string | null = null;
  analyzing = false;
  analysisProgress = 0;
  
  recentDiagnoses = [
    { disease: 'Powdery Mildew', plant: 'Rose', date: 'Jul 3, 2022', image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=100' },
    { disease: 'Bacterial Spot', plant: 'Tomato', date: 'Jul 2, 2022', image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=100' },
    { disease: 'Blight', plant: 'Potato', date: 'Jun 28, 2022', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=100' }
  ];

  detectionResult = {
    disease: 'Downy Mildew',
    scientificName: 'Peronospora farinosa',
    confidence: 73,
    description: 'Downy Mildew is a fungal disease affecting spinach plants causing yellowing and wilting of leaves.',
    treatments: [
      { title: 'Fungicides', description: 'Apply fungicides such as copper-based products to control the spread.' },
      { title: 'Cultural Practices', description: 'Improve air circulation and avoid overhead watering.' },
      { title: 'Resistant Varieties', description: 'Plant resistant varieties when available.' },
      { title: 'Crop Rotation', description: 'Rotate crops to prevent disease buildup in soil.' }
    ],
    riskLevel: 65,
    note: 'This diagnosis and prompt advice are crucial for managing the disease effectively.'
  };

  openCamera(): void {
    this.currentView = 'camera';
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  analyzeImage(): void {
    this.analyzing = true;
    this.analysisProgress = 0;
    
    const interval = setInterval(() => {
      this.analysisProgress += 10;
      if (this.analysisProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          this.analyzing = false;
          this.currentView = 'result';
        }, 500);
      }
    }, 200);
  }

  regenerate(): void {
    this.currentView = 'camera';
    this.selectedImage = null;
  }
}
