'use client';

import React, { useState, useEffect, useRef } from 'react';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const api = process.env.NEXT_PUBLIC_BACK_URL || "http://127.0.0.1:8000";

export default function AIThemedPage() {
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [recommendedEnterprises, setRecommendedEnterprises] = useState([]);
  const [showEnterprises, setShowEnterprises] = useState(false);
  const [moveUp, setMoveUp] = useState(false);
  const rightContainerRef = useRef(null);

  useEffect(() => {
    let index = 0;
    if (result) {
      const intervalId = setInterval(() => {
        setDisplayedText(result.slice(0, index));
        index++;
        if (index > result.length) {
          clearInterval(intervalId);
          // Show enterprises after text animation completes
          setTimeout(() => {
            setShowEnterprises(true);
            // Move the container up after a short delay
            setTimeout(() => {
              setMoveUp(true);
            }, 300);
          }, 500);
        }
      }, 15);  

      return () => clearInterval(intervalId);
    }
  }, [result]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowEnterprises(false);
    setMoveUp(false);
  
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      // Step 1: Save the user profile data
      const saveResponse = await fetch(`${api}/api/user-profile/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!saveResponse.ok) {
        throw new Error(`Error saving user profile! status: ${saveResponse.status}`);
      }
  
      const response = await fetch(`${api}/api/insights/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
  
      if (response.ok) {
        const result = await response.json();


        const jobTitles = result.job_titles || [];
        const enterprises = result.recommended_enterprises || [];
  
        setResult(jobTitles.join("\n") || "No recommendations found.");
        setRecommendedEnterprises(enterprises);
        form.reset();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      setResult("Could not generate suggestions. Check the server configuration and try again.");
      setRecommendedEnterprises([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`relative min-h-screen bg-gradient-to-br from-[#065F78] via-[#4E1C40] to-[#B95532] flex flex-col items-center justify-center p-4 pt-32 lg:p-8 lg:pt-32 font-sans overflow-hidden`}>
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center w-full max-w-[1920px] gap-8">
        <div className="w-full lg:w-[600px] p-8 backdrop-blur-lg bg-white/10 rounded-3xl shadow-2xl mb-6 lg:mb-0">
          <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto w-full">
            <h1 className="text-3xl font-bold text-[#B3D9E0] mb-6 text-center">
              Job Fair <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#B3D9E0] to-[#AF6DA6]">Nexus</span>
            </h1>

            <div className="space-y-2">
              <Label htmlFor="study" className="text-white text-lg">
                What are you studying?
              </Label>
              <Input
                id="study"
                name="study"
                className="w-full bg-gradient-to-br from-[#065F78]/30 to-[#4E1C40]/30 border border-transparent focus:border-[#B95532] focus:ring-[#AF6DA6] text-white placeholder-white/50 rounded-xl font-sans"
                placeholder="Enter your response..."
                required
                style={{
                  background: 'linear-gradient(to bottom right, rgba(6, 95, 120, 0.3), rgba(78, 28, 64, 0.3))',
                  borderWidth: '1px',
                  borderColor: '#065F78',
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hobby" className="text-white text-lg">
                What is your favorite hobby?
              </Label>
              <Input
                id="hobby"
                name="hobby"
                className="w-full bg-gradient-to-br from-[#065F78]/30 to-[#4E1C40]/30 border border-transparent focus:border-[#B95532] focus:ring-[#AF6DA6] text-white placeholder-white/50 rounded-xl font-sans"
                placeholder="Enter your response..."
                required
                style={{
                  background: 'linear-gradient(to bottom right, rgba(6, 95, 120, 0.3), rgba(78, 28, 64, 0.3))',
                  borderWidth: '1px',
                  borderColor: '#065F78',
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="job" className="text-white text-lg">
                What is your dream job?
              </Label>
              <Input
                id="job"
                name="job"
                className="w-full bg-gradient-to-br from-[#065F78]/30 to-[#4E1C40]/30 border border-transparent focus:border-[#B95532] focus:ring-[#AF6DA6] text-white placeholder-white/50 rounded-xl font-sans"
                placeholder="Enter your response..."
                required
                style={{
                  background: 'linear-gradient(to bottom right, rgba(6, 95, 120, 0.3), rgba(78, 28, 64, 0.3))',
                  borderWidth: '1px',
                  borderColor: '#065F78',
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skill" className="text-white text-lg">
                What is something you are skilled at?
              </Label>
              <Input
                id="skill"
                name="skill"
                className="w-full bg-gradient-to-br from-[#065F78]/30 to-[#4E1C40]/30 border border-transparent focus:border-[#B95532] focus:ring-[#AF6DA6] text-white placeholder-white/50 rounded-xl font-sans"
                placeholder="Enter your response..."
                required
                style={{
                  background: 'linear-gradient(to bottom right, rgba(6, 95, 120, 0.3), rgba(78, 28, 64, 0.3))',
                  borderWidth: '1px',
                  borderColor: '#065F78',
                }}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#065F78]/90 to-[#4E1C40]/90 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 font-sans"
              disabled={isLoading}
            >
              {isLoading ? 'Generating...' : 'Generate Insights'}
            </Button>
          </form>
        </div>

        <div 
          ref={rightContainerRef}
          className={`w-full lg:w-[800px] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${
            moveUp ? 'transform -translate-y-16' : ''
          }`}
        >
          <div
            className={`w-full min-h-[300px] bg-gradient-to-br from-[#065F78]/80 to-[#4E1C40]/80 rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden transition-all duration-1000 ease-in-out ${result ? 'scale-100 opacity-100' : 'scale-95 opacity-80'}`}
          >
            <div className="absolute inset-0 bg-circuit-pattern opacity-10"></div>
            <div
              className="text-white text-lg font-light leading-relaxed relative z-10"
              style={{ whiteSpace: "pre-line" }}
            >{displayedText || "Your career suggestions will appear here."}</div>
          </div>
          {showEnterprises && recommendedEnterprises.length > 0 && (
            <section className="mt-8 text-center text-white">
              <h2 className="text-xl font-bold">Explore internships at</h2>
              <ul>{recommendedEnterprises.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
