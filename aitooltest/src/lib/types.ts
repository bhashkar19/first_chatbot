export interface GeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  timestamp: string;
  options: ImageGenerationOptions;
}

export interface ImageGenerationOptions {
  image_dimensions?: string;
  num_outputs?: number;
  num_inference_steps?: number;
  guidance_scale?: number;
  scheduler?: string;
  negative_prompt?: string;
}

export interface ImageGenerationFormProps {
  onGenerate: (prompt: string, options: ImageGenerationOptions) => void;
  isLoading: boolean;
}

export interface ImageDisplayProps {
  isLoading: boolean;
  latestImage?: GeneratedImage;
}

export interface ImageGalleryProps {
  images: GeneratedImage[];
  onDelete: (imageId: string) => void;
} 