Interface দিয়ে একাধিকবার ডিফাইন করলে merge হয়ে যায় । আর type diye interface এর থেকে বেশি কাজ করা যায় । 

any সবকিছু allow করে, Type safety নেই, ভুল হলেও error দেখাবে না । unknown any এর মতো flexible, কিন্তু নিরাপদ type check ছাড়া ব্যবহার করা যায় না । never  এমন টাইপ যা কখনো ঘটবে না
কোনো function কখনো কিছু return করে না function সবসময় error ছোড়ে দেয়।

Union মানে একটা ভেরিয়েবল বা প্যারামিটার একাধিক টাইপ নিতে পারে। Intersection মানে একাধিক টাইপকে একসঙ্গে merge করা, এবং সব প্রপার্টি থাকতে হবে।
