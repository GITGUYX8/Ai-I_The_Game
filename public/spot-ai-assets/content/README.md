# Content Folders for "Spit or Steal: The Truth"

## 📁 Folder Structure

```
public/content/
├── ai-generated/
│   ├── images/          # AI-generated images (DALL-E, Midjourney, etc.)
│   └── videos/          # AI-generated videos (Runway, Sora, etc.)
└── human-made/
    ├── images/          # Human-created photos/artwork
    └── videos/          # Human-filmed videos
```

## 📝 How to Add Content

### For Images:
1. **AI-Generated Images**: Place in `ai-generated/images/`
   - Name format: `ai-1.jpg`, `ai-2.png`, etc.
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

2. **Human-Made Images**: Place in `human-made/images/`
   - Name format: `human-1.jpg`, `human-2.png`, etc.
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

### For Videos:
1. **AI-Generated Videos**: Place in `ai-generated/videos/`
   - Name format: `ai-1.mp4`, `ai-2.webm`, etc.
   - Supported formats: `.mp4`, `.webm`, `.mov`

2. **Human-Made Videos**: Place in `human-made/videos/`
   - Name format: `human-1.mp4`, `human-2.webm`, etc.
   - Supported formats: `.mp4`, `.webm`, `.mov`

## 🎯 Content Guidelines

### AI-Generated Content:
- DALL-E, Midjourney, Stable Diffusion images
- Runway ML, Sora, Gen-2 videos
- Text-to-image/video AI outputs
- AI-enhanced or AI-filtered content

### Human-Made Content:
- Real photographs
- Hand-drawn artwork
- Paintings and illustrations
- Real-world filmed videos
- Human-edited footage

## 🔄 Updating the Database

After adding new content files, run this SQL in Supabase to register them:

```sql
-- Example for adding an image pair
INSERT INTO content_pairs (round_type, content_a, content_b, human_content, ai_content, correct_answer)
VALUES 
  ('image', '/content/ai-generated/images/ai-1.jpg', '/content/human-made/images/human-1.jpg', 'b', 'a', 'ai');

-- Example for adding a video pair
INSERT INTO content_pairs (round_type, content_a, content_b, human_content, ai_content, correct_answer)
VALUES 
  ('video', '/content/ai-generated/videos/ai-1.mp4', '/content/human-made/videos/human-1.mp4', 'b', 'a', 'ai');
```

## 📊 Content Types

The game will randomly select between:
- **Text content** - AI-generated vs human-written text
- **Image content** - AI-generated vs human-created images
- **Video content** - AI-generated vs human-filmed videos

## ⚠️ Important Notes

1. Keep file sizes reasonable:
   - Images: < 2MB recommended
   - Videos: < 10MB recommended (for faster loading)

2. All content must be appropriate and safe for all audiences

3. Ensure you have rights to use all content (especially human-made)

4. The system will randomly show either content_a or content_b to players

## 🚀 Quick Start

1. Add at least 5 AI images and 5 human images
2. Add at least 3 AI videos and 3 human videos
3. Run the database update SQL (see below)
4. Start playing!

## 📝 Sample Database Insert

```sql
-- Clear existing test content (optional)
DELETE FROM content_pairs;

-- Add image pairs
INSERT INTO content_pairs (round_type, content_a, content_b, human_content, ai_content, correct_answer)
VALUES 
  ('image', '/content/ai-generated/images/ai-1.jpg', '/content/human-made/images/human-1.jpg', 'b', 'a', 'ai'),
  ('image', '/content/ai-generated/images/ai-2.jpg', '/content/human-made/images/human-2.jpg', 'b', 'a', 'ai'),
  ('image', '/content/human-made/images/human-3.jpg', '/content/ai-generated/images/ai-3.jpg', 'a', 'b', 'human'),
  ('image', '/content/human-made/images/human-4.jpg', '/content/ai-generated/images/ai-4.jpg', 'a', 'b', 'human'),
  ('image', '/content/ai-generated/images/ai-5.jpg', '/content/human-made/images/human-5.jpg', 'b', 'a', 'ai');

-- Add video pairs
INSERT INTO content_pairs (round_type, content_a, content_b, human_content, ai_content, correct_answer)
VALUES 
  ('video', '/content/ai-generated/videos/ai-1.mp4', '/content/human-made/videos/human-1.mp4', 'b', 'a', 'ai'),
  ('video', '/content/human-made/videos/human-2.mp4', '/content/ai-generated/videos/ai-2.mp4', 'a', 'b', 'human'),
  ('video', '/content/ai-generated/videos/ai-3.mp4', '/content/human-made/videos/human-3.mp4', 'b', 'a', 'ai');
```
