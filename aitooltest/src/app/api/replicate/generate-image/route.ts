import { NextResponse } from "next/server";
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(request: Request) {
  if (!process.env.REPLICATE_API_TOKEN) {
    throw new Error(
      "The REPLICATE_API_TOKEN environment variable is not set. See README.md for instructions on how to set it."
    );
  }

  const { prompt, image_dimensions, num_inference_steps, guidance_scale, scheduler, negative_prompt } = await request.json();

  try {
    console.log("Generating image with prompt:", prompt);
    console.log("Options:", { image_dimensions, num_inference_steps, guidance_scale, negative_prompt });
    
    const output = await replicate.run(
      "bytedance/seedream-3",
      {
        input: {
          prompt: prompt,
          width: image_dimensions ? parseInt(image_dimensions.split('x')[0]) : 1024,
          height: image_dimensions ? parseInt(image_dimensions.split('x')[1]) : 1024,
          num_inference_steps: num_inference_steps || 28,
          guidance_scale: guidance_scale || 7.5,
          negative_prompt: negative_prompt || "",
        },
      }
    );

    console.log("Replicate output:", output);
    console.log("Output type:", typeof output);
    console.log("Output length:", Array.isArray(output) ? output.length : 'not array');

    // Handle different response formats
    let imageUrl;
    if (Array.isArray(output)) {
      imageUrl = output[0];
    } else if (typeof output === 'string') {
      imageUrl = output;
    } else {
      console.error("Unexpected output format:", output);
      throw new Error("Unexpected response format from Replicate");
    }

    console.log("Final image URL:", imageUrl);

    return NextResponse.json({ output: [imageUrl] }, { status: 200 });
  } catch (error) {
    console.error("Error from Replicate API:", error);
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
