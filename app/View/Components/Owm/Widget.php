<?php

namespace App\View\Components\Owm;

use Illuminate\View\Component;

class Widget extends Component
{
    public $location; // the reverse geo result of owm
    public $weather; // the reseult of OneCall API of OWM
    /**
     * Create a new component instance.
     *
     * @return void
     */
    public function __construct($location, $weather)
    {
        //
        $this->location = $location;
        $this->weather = $weather;
    }

    /**
     * Get the view / contents that represent the component.
     *
     * @return \Illuminate\Contracts\View\View|\Closure|string
     */
    public function render()
    {
        return view('components.owm.widget');
    }
}
