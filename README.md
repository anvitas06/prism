# prism
if (error) {
        console.log("❌ SUPABASE ERROR:", error.message, error.details);
        throw error;
      }

      return NextResponse.json({ message: "Review completed and saved!" }, { status: 200 });
    }
