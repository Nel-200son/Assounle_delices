export default function RedDivider() {
  return (
    <div className="flex items-center justify-center my-8 w-full max-w-md mx-auto">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-red-primary to-red-primary" />
      <div className="mx-4 text-gold flex items-center gap-1">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {/* Utensils icon */}
          <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm8-7c-2.76 0-5 2.24-5 5v5h3v10h2.5V2h-.5z"/>
        </svg>
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-red-primary via-red-primary to-transparent" />
    </div>
  )
}
