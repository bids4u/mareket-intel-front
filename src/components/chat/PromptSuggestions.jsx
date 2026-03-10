export default function PromptSuggestions({ prompts, onClick }) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">

      {prompts.map((prompt, index) => (
        <button
          key={index}
          onClick={() => onClick(prompt)}
          className="bg-gray-200 px-3 py-1 rounded text-sm hover:bg-gray-300"
        >
          {prompt}
        </button>
      ))}

    </div>
  );
}