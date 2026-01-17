export type PdfGenerationResult =
  | {
      success: true;
      url: string;
      filename: string;
      message: string;
    }
  | {
      success: false;
      error: string;
    };
