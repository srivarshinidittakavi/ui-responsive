import { useState } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

import img1 from "../assets/image.png";
import img2 from "../assets/coffee.jpg";
import img3 from "../assets/image.png";

const images = [img1, img2, img3];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <Card className="max-w-sm mx-auto mt-6">
      <CardHeader>
        <CardTitle className="text-center">Image Slideshow</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <img
          src={images[index]}
          alt={`Slide ${index + 1}`}
          className="mx-auto w-60 h-40 object-cover rounded-lg"
        />
        <div className="mt-4 flex justify-center gap-4">
          <Button onClick={prev} className="bg-gray-200 hover:bg-gray-300">
            Previous
          </Button>
          <Button onClick={next} className="bg-gray-200 hover:bg-gray-300">
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
